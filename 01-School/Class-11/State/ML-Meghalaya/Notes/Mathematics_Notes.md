---
notes_for: school|ML|Class-11|Science-PCM
board: MBOSE (Meghalaya Board of School Education) — CBSE Class XI syllabus adopted w.e.f. 2026-27 (MBOSE Notification No. 51, 16 June 2026)
level: Class 11 (Senior Secondary, HSSLC first year), Science-PCM
subject: Mathematics (CBSE Subject Code 041)
textbook: Mathematics Textbook for Class XI, NCERT (Meghalaya Edition)
session: 2026-27
units_covered: 5
mnemonic_count: 34
last_written: 2026-10-12
---

# Meghalaya (MBOSE) Class 11 — Mathematics: Complete Study Notes
*Based on the syllabus in `../ML_Class-11_Science-PCM.md` §3.3 · Textbook: Mathematics Textbook for Class XI, NCERT (Meghalaya Edition)*

## How to use these notes
MBOSE follows the CBSE Class XI Mathematics syllabus for 2026-27: five units (I–V), theory 80 marks + internal assessment 20 marks. Every sub-topic in §3.3 of the syllabus file has its own `###` heading, numbered unit.item. Topics the syllabus marks **formative-only** (taught and assessed formatively, not in the summative theory paper) are given their own headings and tagged **[Formative-only]**; JEE-bound PCM students should still master them. Each heading has Definition, Key facts, Rules, a Worked example with arithmetic, Common errors and, where a list or formula family exists, a 🧠 mnemonic with its expansion. All mnemonics are collected at the end.

> ⚠️ Unverified — the exact chapter numbering of the NCERT (Meghalaya Edition) textbook was not checked; headings follow the syllabus wording, and the content taught is standard NCERT Class XI Mathematics.

---

## Unit I — Sets and Functions (23 marks)

### 1.1 Sets

**Definition.** A **set** is a well-defined collection of distinct objects, called its **elements**. We write a ∈ A for "a belongs to A". Sets are denoted by capital letters.

**Key facts**
1. **Representations.** Roster form: A = {1, 2, 3}. Set-builder form: A = {x : x is a natural number, x < 4}.
2. **Empty set** ∅ = { } has no element; ∅ ≠ {0} and ∅ ≠ {∅}. A **finite** set has a countable, ending number of elements; otherwise it is **infinite**. Two sets are **equal** if they have exactly the same elements.
3. **Subset:** A ⊆ B if every element of A is in B. ∅ ⊆ A and A ⊆ A. A set with n elements has 2ⁿ subsets (2ⁿ − 1 proper subsets). The **power set** P(A) is the set of all subsets of A.
4. **Subsets of the reals — intervals** (a < b): open (a, b) = {x : a < x < b}; closed [a, b] = {x : a ≤ x ≤ b}; half-open [a, b) and (a, b]. Length of each = b − a.
5. **Universal set** U: the set containing all objects under discussion. **Venn diagram:** sets drawn as circles inside a rectangle that represents U.
6. **Operations:** union A ∪ B = {x : x ∈ A or x ∈ B}; intersection A ∩ B = {x : x ∈ A and x ∈ B}; difference A − B = {x : x ∈ A and x ∉ B}; complement A′ = U − A.
7. **Properties of complement:** (A′)′ = A; A ∪ A′ = U; A ∩ A′ = ∅; ∅′ = U; U′ = ∅; De Morgan: (A ∪ B)′ = A′ ∩ B′ and (A ∩ B)′ = A′ ∪ B′.

**Rules / formulas**
- n(A ∪ B) = n(A) + n(B) − n(A ∩ B). If A, B are disjoint, n(A ∪ B) = n(A) + n(B).
- n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A∩B) − n(B∩C) − n(A∩C) + n(A∩B∩C).
- n(A − B) = n(A) − n(A ∩ B).

**Worked example.** In a class of 40, 25 play football and 18 play cricket; 8 play both. How many play neither?
n(F ∪ C) = 25 + 18 − 8 = 35. Neither = 40 − 35 = 5.

**Worked example (intervals).** If A = [−3, 5) and B = (1, 8], find A ∩ B and A ∪ B. On the number line A runs from −3 (included) to 5 (excluded); B from 1 (excluded) to 8 (included). A ∩ B = (1, 5). A ∪ B = [−3, 8]. (At 5: A excludes it but B includes it, so 5 ∈ A ∪ B.)

**Common errors.** Writing 1 ⊆ A for 1 ∈ A ({1} ⊆ A is correct); forgetting ∅ and A itself when listing subsets; treating {∅} as empty; including the endpoint of an open interval.

> **🧠 Mnemonic — Standard number sets in order of inclusion**
> **N W Z Q R**
> N — Natural, W — Whole, Z — Integers, Q — Rationals (quotients), R — Reals
> *Why it sticks:* "Never Walk Zig-zag, Quickly Run" — each set sits inside the next one.

> **🧠 Mnemonic — Interval brackets**
> **"Square keeps, round rejects"**
> [ ] — endpoint kept (included); ( ) — endpoint rejected (excluded)
> *Why it sticks:* a square bracket is a box that holds the point in; a round bracket lets it roll away.

### 1.1F Practical problems on union and intersection of two sets [Formative-only]

**Definition.** Word problems that use n(A ∪ B) = n(A) + n(B) − n(A ∩ B) to count people or objects belonging to one, both or neither of two categories.

**Key facts**
1. Only A: n(A) − n(A ∩ B). Only B: n(B) − n(A ∩ B).
2. Exactly one of the two: n(A) + n(B) − 2n(A ∩ B).
3. Neither: n(U) − n(A ∪ B).
4. Draw a Venn diagram and fill the overlap first, then the "only" regions.

**Worked example.** In a village, 70 families read Khasi newspapers, 55 read English, and 30 read both. Total families surveyed: 100. (a) How many read at least one? 70 + 55 − 30 = 95. (b) Only Khasi: 70 − 30 = 40. (c) Only English: 55 − 30 = 25. (d) Neither: 100 − 95 = 5. Check: 40 + 30 + 25 + 5 = 100.

**Common errors.** Adding 70 + 55 = 125 and stopping (double-counts the 30 in both); putting the whole 70 in the Khasi-only region instead of 70 − 30.

### 1.2 Relations and Functions

**Definition.** The **Cartesian product** A × B = {(a, b) : a ∈ A, b ∈ B}, the set of all ordered pairs. A **relation** R from A to B is any subset of A × B. A **function** f : A → B is a relation in which every element of A has **exactly one** image in B.

**Key facts**
1. **Ordered pairs:** (a, b) = (c, d) iff a = c and b = d; (a, b) ≠ (b, a) in general.
2. If n(A) = p and n(B) = q then n(A × B) = pq; number of relations from A to B = 2^(pq). A × ∅ = ∅. R × R × R = {(x, y, z) : x, y, z ∈ R} is the set of ordered triplets (the basis of 3-D space).
3. **Domain** of a relation = set of first elements; **co-domain** = the set B; **range** = set of second elements actually used. Range ⊆ co-domain.
4. A function is a special relation: no element of the domain is left without an image, and none has two images. Pictorially: arrow diagram, one arrow from each element of A.
5. **Real-valued functions** and their graphs:
   - Constant f(x) = c: horizontal line; range {c}.
   - Identity f(x) = x: line through the origin at 45°; domain = range = R.
   - Polynomial f(x) = a₀ + a₁x + … + aₙxⁿ; domain R.
   - Rational f(x) = p(x)/q(x), q(x) ≠ 0.
   - Modulus f(x) = |x| = x if x ≥ 0, −x if x < 0; domain R, range [0, ∞); V-shaped graph.
   - Signum f(x) = 1 if x > 0, 0 if x = 0, −1 if x < 0; domain R, range {−1, 0, 1}.
   - Exponential f(x) = aˣ (a > 0, a ≠ 1); domain R, range (0, ∞).
   - Logarithmic f(x) = logₐ x; domain (0, ∞), range R.
   - Greatest integer f(x) = [x] = the greatest integer ≤ x; domain R, range Z; step graph.
6. **Algebra of functions** (common domain): (f ± g)(x) = f(x) ± g(x); (fg)(x) = f(x)g(x); (f/g)(x) = f(x)/g(x), g(x) ≠ 0; (cf)(x) = c·f(x).

**Worked example (domain).** Find the domain of f(x) = √(x − 2)/(x − 5). The root needs x − 2 ≥ 0, so x ≥ 2. The denominator needs x ≠ 5. Domain = [2, ∞) − {5} = [2, 5) ∪ (5, ∞).

**Worked example (counting).** A = {1, 2, 3}, B = {a, b}. n(A × B) = 3 × 2 = 6; relations from A to B: 2⁶ = 64. The relation R = {(1, a), (2, a), (3, b)} is also a function: each of 1, 2, 3 has exactly one image. Domain {1, 2, 3}, range {a, b}.

**Worked example (greatest integer).** [3.7] = 3, [−2.3] = −3 (the greatest integer not exceeding −2.3), [5] = 5.

**Common errors.** Taking [−2.3] = −2 (that is truncation, not floor); saying a relation with one element mapped to two images is a function; writing the range as the co-domain; forgetting the log domain x > 0.

> **🧠 Mnemonic — Function types to remember**
> **"I C P R M S E L G"** — "I Can Plot Real Math, Sir; Every Line Goes"
> I — Identity, C — Constant, P — Polynomial, R — Rational, M — Modulus, S — Signum, E — Exponential, L — Logarithmic, G — Greatest-integer
> *Why it sticks:* the sentence runs in the order the syllabus lists the functions.

> **🧠 Mnemonic — Domain, co-domain, range**
> **"D–C–R: Departs, Catalogue, Results"**
> Domain = where inputs Depart from; Co-domain = the Catalogue of all allowed outputs; Range = the Results actually produced
> *Why it sticks:* Range is always a part of the Catalogue.

### 1.2F Composition of functions [Formative-only]

**Definition.** For f : A → B and g : B → C, the **composition** g ∘ f : A → C is defined by (g ∘ f)(x) = g(f(x)): apply f first, then g.

**Key facts**
1. The range of f must lie inside the domain of g.
2. In general g ∘ f ≠ f ∘ g (composition is not commutative).
3. Composition is associative: h ∘ (g ∘ f) = (h ∘ g) ∘ f.

**Worked example.** f(x) = x², g(x) = x + 3. (g ∘ f)(x) = g(x²) = x² + 3. (f ∘ g)(x) = f(x + 3) = (x + 3)² = x² + 6x + 9. At x = 2: g∘f = 4 + 3 = 7; f∘g = 5² = 25. They differ.

**Common errors.** Reading "g ∘ f" left-to-right and applying g first; assuming both orders give the same answer.

### 1.3 Trigonometric Functions

**Definition.** An angle is **positive** if measured anticlockwise, **negative** if clockwise. One **radian** is the angle subtended at the centre of a circle by an arc equal in length to the radius. On the **unit circle** x² + y² = 1, for an angle x with terminal point P(a, b): cos x = a, sin x = b.

**Key facts**
1. **Conversion:** π radian = 180°; 1 radian = 180°/π ≈ 57°16′ (about 57.296°); 1° = π/180 radian ≈ 0.01745 rad.
2. **Arc length:** l = rθ (θ in radians).
3. **Signs:** all positive in quadrant I; only sin (and cosec) in II; only tan (and cot) in III; only cos (and sec) in IV.
4. **Domain and range:**
   - sin x, cos x: domain R, range [−1, 1].
   - tan x = sin x/cos x: domain R − {(2n+1)π/2}, range R.
   - cot x: domain R − {nπ}, range R.
   - sec x: domain R − {(2n+1)π/2}, range (−∞, −1] ∪ [1, ∞); cosec x: domain R − {nπ}, same range.
5. **Periods:** sin, cos, cosec, sec have period 2π; tan, cot have period π.
6. **Standard values:**

| x | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | 1/√2 | √3/2 | 1 |
| cos | 1 | √3/2 | 1/√2 | 1/2 | 0 |
| tan | 0 | 1/√3 | 1 | √3 | not defined |

7. **Identities:** sin²x + cos²x = 1 for every real x; 1 + tan²x = sec²x; 1 + cot²x = cosec²x.
8. **Related angles:** sin(−x) = −sin x; cos(−x) = cos x; sin(π/2 − x) = cos x; cos(π/2 − x) = sin x; sin(π − x) = sin x; cos(π − x) = −cos x.

**Rules / formulas**
- sin(x ± y) = sin x cos y ± cos x sin y.
- cos(x ± y) = cos x cos y ∓ sin x sin y.
- tan(x ± y) = (tan x ± tan y)/(1 ∓ tan x tan y); cot(x ± y) = (cot x cot y ∓ 1)/(cot y ± cot x).
- sin 2x = 2 sin x cos x = 2 tan x/(1 + tan²x).
- cos 2x = cos²x − sin²x = 2cos²x − 1 = 1 − 2sin²x = (1 − tan²x)/(1 + tan²x).
- tan 2x = 2 tan x/(1 − tan²x).
- sin 3x = 3 sin x − 4 sin³x; cos 3x = 4cos³x − 3 cos x; tan 3x = (3 tan x − tan³x)/(1 − 3 tan²x).
- cos x + cos y = 2 cos((x+y)/2) cos((x−y)/2); cos x − cos y = −2 sin((x+y)/2) sin((x−y)/2); sin x + sin y = 2 sin((x+y)/2) cos((x−y)/2); sin x − sin y = 2 cos((x+y)/2) sin((x−y)/2).
- Product-to-sum: 2 cos x cos y = cos(x+y) + cos(x−y); 2 sin x sin y = cos(x−y) − cos(x+y); 2 sin x cos y = sin(x+y) + sin(x−y).

**Worked example (conversion).** Convert 75° to radians: 75 × π/180 = 5π/12. Convert 7π/6 to degrees: 7 × 180/6 = 210°.

**Worked example (sin 15°).** sin 15° = sin(45° − 30°) = sin 45° cos 30° − cos 45° sin 30° = (1/√2)(√3/2) − (1/√2)(1/2) = (√3 − 1)/(2√2) = (√6 − √2)/4 ≈ (2.449 − 1.414)/4 = 0.2588.

**Worked example (sum to product).** Prove cos 5x + cos 3x = 2 cos 4x cos x. Take x₁ = 5x, y = 3x: (5x+3x)/2 = 4x; (5x−3x)/2 = x. So cos 5x + cos 3x = 2 cos 4x cos x.

**Worked example (arc length).** A wheel of radius 21 cm turns through 60°. θ = 60 × π/180 = π/3. l = 21 × π/3 = 7π ≈ 22 cm (taking π = 22/7: 7 × 22/7 = 22 cm).

**Common errors.** Using degrees in l = rθ; writing sin(x + y) = sin x + sin y; wrong sign in cos(x + y) (it is minus sin·sin); forgetting that tan 90° is undefined; writing cos 2x = 2cos x − 1.

> **🧠 Mnemonic — Signs in the four quadrants**
> **ASTC — "All Students Take Coffee"**
> A — All positive (Quadrant I); S — Sine positive (II); T — Tan positive (III); C — Cos positive (IV)
> *Why it sticks:* read anticlockwise starting from the top-right quadrant.

> **🧠 Mnemonic — Sines of 0°, 30°, 45°, 60°, 90°**
> **√0, √1, √2, √3, √4 — all over 2**
> sin: √0/2 = 0; √1/2 = 1/2; √2/2 = 1/√2; √3/2; √4/2 = 1. cos: the same list read backwards.
> *Why it sticks:* a single counting pattern 0, 1, 2, 3, 4 gives every value.

> **🧠 Mnemonic — Ratio definitions**
> **SOH-CAH-TOA**
> Sin = Opposite/Hypotenuse; Cos = Adjacent/Hypotenuse; Tan = Opposite/Adjacent
> *Why it sticks:* the standard chant used worldwide.

> **🧠 Mnemonic — Addition formulas**
> **"Sine: sin-cos, cos-sin, same sign. Cosine: cos-cos, sin-sin, opposite sign."**
> sin(x+y) = sin x cos y + cos x sin y; cos(x+y) = cos x cos y − sin x sin y
> *Why it sticks:* sine keeps its sign, cosine flips it.

### 1.3F General solution of trigonometric equations sin y = sin a, cos y = cos a, tan y = tan a [Formative-only]

**Definition.** The **general solution** of a trigonometric equation is the formula that gives all real solutions, using an integer n.

**Rules / formulas**
- sin y = sin a ⇒ y = nπ + (−1)ⁿ a, n ∈ Z.
- cos y = cos a ⇒ y = 2nπ ± a, n ∈ Z.
- tan y = tan a ⇒ y = nπ + a, n ∈ Z.
- Special: sin y = 0 ⇒ y = nπ; cos y = 0 ⇒ y = (2n+1)π/2; tan y = 0 ⇒ y = nπ.
- sin²y = sin²a ⇒ y = nπ ± a; cos²y = cos²a ⇒ y = nπ ± a; tan²y = tan²a ⇒ y = nπ ± a.

**Worked example.** Solve sin x = √3/2. √3/2 = sin(π/3), so a = π/3. x = nπ + (−1)ⁿ π/3. For n = 0: π/3; n = 1: π − π/3 = 2π/3; n = 2: 2π + π/3 = 7π/3. 

**Worked example.** Solve cos 2x = 1/2 = cos(π/3). 2x = 2nπ ± π/3 ⇒ x = nπ ± π/6.

**Worked example.** Solve tan x = −1 = tan(−π/4). x = nπ − π/4.

**Common errors.** Giving only the principal value; using 2nπ ± a for sine; forgetting that tan has period π not 2π; dividing both sides of an equation by sin x and losing the roots where sin x = 0.

> **🧠 Mnemonic — General solutions**
> **"Sine alternates, Cosine doubles-and-pluses-minuses, Tan is plain"**
> sin: nπ + (−1)ⁿ a; cos: 2nπ ± a; tan: nπ + a
> *Why it sticks:* sin has the odd (−1)ⁿ twist; cos has the double "2π and ±"; tan's period π is the simplest.

---

## Unit II — Algebra (25 marks)

### 2.1 Complex Numbers and Quadratic Equations

**Definition.** The **imaginary unit** i = √−1, so i² = −1. A **complex number** is z = a + ib with a, b real; a = Re(z) is the real part and b = Im(z) the imaginary part. The need arises because equations such as x² + 1 = 0 have no real root. The **Argand plane** represents z = a + ib as the point (a, b); the x-axis is the real axis and the y-axis the imaginary axis.

**Key facts**
1. **Equality:** a + ib = c + id iff a = c and b = d.
2. **Algebraic properties:** addition and multiplication are closed, commutative, associative; additive identity 0; multiplicative identity 1; additive inverse −z; multiplicative inverse 1/z = (a − ib)/(a² + b²) for z ≠ 0; multiplication distributes over addition.
3. **Conjugate:** z̄ = a − ib. Then z·z̄ = a² + b². **Modulus** |z| = √(a² + b²). Also |z|² = z·z̄ and |z₁z₂| = |z₁||z₂|.
4. **Powers of i:** i⁴ = 1, so iⁿ depends only on n mod 4.
5. **Argand plane:** |z| is the distance of the point from the origin; the conjugate is the mirror image in the real axis.
6. **Quadratic ax² + bx + c = 0 (a ≠ 0)** has roots x = (−b ± √D)/(2a), where D = b² − 4ac. If D < 0 and a, b, c are real, the roots are complex conjugates: (−b ± i√(4ac − b²))/(2a).
7. Sum of roots = −b/a; product of roots = c/a.

**Worked example (multiplication).** (2 + 3i)(1 − i) = 2 − 2i + 3i − 3i² = 2 + i + 3 = 5 + i.

**Worked example (division).** (3 + 4i)/(1 − 2i): multiply top and bottom by the conjugate 1 + 2i. Numerator: (3 + 4i)(1 + 2i) = 3 + 6i + 4i + 8i² = 3 + 10i − 8 = −5 + 10i. Denominator: 1² + 2² = 5. Result: (−5 + 10i)/5 = −1 + 2i.

**Worked example (powers of i).** i²⁰²⁶: 2026 ÷ 4 = 506 remainder 2, so i²⁰²⁶ = i² = −1.

**Worked example (modulus).** |3 − 4i| = √(9 + 16) = √25 = 5.

**Worked example (quadratic).** Solve x² + x + 1 = 0. D = 1 − 4 = −3. x = (−1 ± √−3)/2 = (−1 ± i√3)/2. Check sum = −1 = −b/a, product = (1 + 3)/4 = 1 = c/a.

**Common errors.** Writing √−2 × √−3 = √6 (correct: i√2 · i√3 = i²√6 = −√6); forgetting i² = −1 in expanding; dividing without using the conjugate; stating |a + ib| = a + b.

> **🧠 Mnemonic — Powers of i**
> **"i, −1, −i, 1 — then repeat"**
> i¹ = i; i² = −1; i³ = −i; i⁴ = 1; remainder of n ÷ 4 picks the term (remainder 0 → 1)
> *Why it sticks:* a four-step rotation by 90° each time around the Argand plane.

> **🧠 Mnemonic — Nature of roots by discriminant**
> **"D > 0 two real, D = 0 twin, D < 0 a conjugate pair"**
> D > 0: two distinct real roots; D = 0: two equal real roots; D < 0: two complex-conjugate roots
> *Why it sticks:* the discriminant "discriminates" which type of root appears.

### 2.1F Polar representation, Fundamental Theorem of Algebra and quadratics in the complex system [Formative-only]

**Definition.** **Polar form** of z = a + ib: z = r(cos θ + i sin θ), where r = |z| and θ = arg z (the **argument**) satisfies a = r cos θ, b = r sin θ. The **principal argument** lies in (−π, π].

**Key facts**
1. Locate the quadrant of (a, b) first; tan θ = b/a only gives θ up to the quadrant.
2. **Fundamental Theorem of Algebra (statement):** every polynomial equation of degree n ≥ 1 with complex coefficients has at least one complex root; consequently it has exactly n roots counting multiplicity.
3. A quadratic with **real** coefficients and D < 0 has two conjugate complex roots, as above.

**Worked example.** Write z = 1 + i in polar form. r = √(1 + 1) = √2. tan θ = 1/1 = 1 and the point is in quadrant I, so θ = π/4. z = √2 (cos π/4 + i sin π/4). Check: √2 × 1/√2 = 1 for both parts.

**Worked example.** z = −1 + i√3. r = √(1 + 3) = 2. cos θ = −1/2, sin θ = √3/2 ⇒ θ = 2π/3. z = 2(cos 2π/3 + i sin 2π/3).

**Worked example (quadratic).** Solve 2x² − 4x + 5 = 0. D = 16 − 40 = −24. x = (4 ± i√24)/4 = (4 ± 2i√6)/4 = 1 ± i√6/2.

**Common errors.** Taking θ = tan⁻¹(b/a) blindly (wrong quadrant for −1 + i√3: tan⁻¹(−√3) = −π/3, but the correct angle is 2π/3); claiming a real-coefficient quadratic can have one complex root without its conjugate.

### 2.2 Linear Inequalities

**Definition.** A **linear inequality in one variable** compares two linear expressions using <, ≤, > or ≥, for example 3x − 2 < 2x + 1. A **solution** is any value making it true; the **solution set** is shown on the number line.

**Key facts / Rules**
1. The same number may be added to or subtracted from both sides.
2. Both sides may be multiplied or divided by the same **positive** number.
3. Multiplying or dividing by a **negative** number **reverses** the inequality sign.
4. Number-line representation: a hollow (open) circle for < or >; a filled circle for ≤ or ≥.
5. Modulus inequalities: |x| < a ⇔ −a < x < a; |x| > a ⇔ x < −a or x > a (a > 0).
6. A double inequality such as a < f(x) < b is solved by operating on all three parts at once.

**Worked example.** Solve 3x − 2 < 2x + 1. Subtract 2x: x − 2 < 1. Add 2: x < 3. Solution: (−∞, 3).

**Worked example.** Solve −3 ≤ 2x + 1 < 7. Subtract 1: −4 ≤ 2x < 6. Divide by 2: −2 ≤ x < 3. Solution: [−2, 3).

**Worked example (sign flip).** Solve −4x ≥ 12. Divide by −4 and reverse: x ≤ −3.

**Worked example (modulus).** |2x − 3| ≤ 5 ⇒ −5 ≤ 2x − 3 ≤ 5 ⇒ −2 ≤ 2x ≤ 8 ⇒ −1 ≤ x ≤ 4.

**Common errors.** Not reversing the sign on dividing by a negative; using a filled circle for strict inequalities; solving |x| > a as −a > x > a.

> **🧠 Mnemonic — Modulus inequalities**
> **"Less-than is between, greater-than is beyond"**
> |x| < a ⇒ −a < x < a (between); |x| > a ⇒ x < −a or x > a (beyond)
> *Why it sticks:* "less" keeps x close to zero; "greater" pushes it outside.

### 2.2F Graphical solution of linear inequalities in two variables [Formative-only]

**Definition.** The graph of ax + by ≤ c (or <, ≥, >) is a **half-plane** bounded by the line ax + by = c. A **system** of such inequalities is solved by the common region of all half-planes.

**Rules**
1. Draw the boundary line: solid for ≤ or ≥ (points on the line are solutions); dashed for < or >.
2. Test a point not on the line (the origin if the line does not pass through it) in the inequality. If true, shade the side containing it; if false, shade the other side.
3. For a system, shade each and take the overlap; x ≥ 0, y ≥ 0 restricts to the first quadrant.

**Worked example.** Graph 2x + 3y ≤ 6. Line through intercepts (3, 0) and (0, 2). Test origin: 0 ≤ 6 is true, so shade the side containing the origin, with a solid line. Adding x ≥ 0, y ≥ 0 gives the triangle with vertices (0, 0), (3, 0) and (0, 2).

**Common errors.** Using a solid line for strict inequality; testing a point on the line (gives no information); forgetting that x ≥ 0 means the region to the right of the y-axis.

### 2.3 Permutations and Combinations

**Definition.** **Fundamental principle of counting:** if one task can be done in m ways and, after it, a second task in n ways, the two together can be done in m × n ways (multiplication principle); if the tasks are alternatives, the count is m + n (addition principle). **n!** = n(n−1)(n−2)…2·1, with 0! = 1. A **permutation** is an arrangement (order matters); a **combination** is a selection (order does not matter).

**Rules / formulas**
- ⁿPᵣ = n!/(n − r)! (0 ≤ r ≤ n); ⁿPₙ = n!.
- ⁿCᵣ = n!/(r!(n − r)!) = ⁿPᵣ / r!. So ⁿPᵣ = r! × ⁿCᵣ (derivation: choose r objects, then arrange them in r! ways).
- ⁿCᵣ = ⁿCₙ₋ᵣ; ⁿCᵣ + ⁿCᵣ₋₁ = ⁿ⁺¹Cᵣ; ⁿC₀ = ⁿCₙ = 1.
- Arrangements of n objects of which p are alike of one kind, q of another: n!/(p! q!).
- If ⁿCₐ = ⁿC_b then a = b or a + b = n.

**Worked example (PCM Mathematics paper).** Arrangements of all letters of MEGHALAYA (9 letters: M, E, G, H, A, L, A, Y, A; A occurs 3 times): 9!/3! = 362880/6 = 60480.

**Worked example (combination).** Choose 3 students from 6 boys and 4 girls so that at least one girl is included. Total = ¹⁰C₃ = 10·9·8/(3·2·1) = 120. All boys = ⁶C₃ = 6·5·4/6 = 20. Required = 120 − 20 = 100.

**Worked example (permutation).** Number of 3-digit numbers with distinct digits from 1–9: ⁹P₃ = 9 × 8 × 7 = 504.

**Common errors.** Using permutation when order is irrelevant (committees, hands of cards); forgetting to divide by repeated-letter factorials; using ⁿCᵣ with r > n; confusing "at least one" with "exactly one" (use the complement).

> **🧠 Mnemonic — Counting principle**
> **"AND multiplies, OR adds"**
> Step 1 AND step 2 → m × n; Option 1 OR option 2 → m + n
> *Why it sticks:* "and" builds up a path; "or" just offers a fork.

> **🧠 Mnemonic — Permutation versus combination**
> **P = Place, C = Choose**
> P — Place (arrangement, order matters); C — Choose (selection, order does not)
> *Why it sticks:* a queue is Placed in order; a committee is only Chosen.

### 2.4 Binomial Theorem

**Definition.** The **binomial theorem** for a positive integer n: (a + b)ⁿ = ⁿC₀aⁿ + ⁿC₁aⁿ⁻¹b + ⁿC₂aⁿ⁻²b² + … + ⁿCₙbⁿ = Σ ⁿCᵣ aⁿ⁻ʳ bʳ (r from 0 to n). The numbers ⁿCᵣ are the **binomial coefficients**.

**Key facts**
1. **Historical perspective:** the triangle of coefficients was known in India as Meru-prastara (Pingala) and appears in Chinese and Persian works before Pascal.
2. The expansion has n + 1 terms; the powers of a decrease from n to 0 while those of b increase 0 to n; the exponents in each term add to n.
3. Coefficients are symmetric: ⁿCᵣ = ⁿCₙ₋ᵣ. The sum of all coefficients is 2ⁿ (put a = b = 1).
4. **Pascal's triangle:** each entry is the sum of the two above it; row n gives the coefficients of (a + b)ⁿ.
   Row 0: 1; Row 1: 1 1; Row 2: 1 2 1; Row 3: 1 3 3 1; Row 4: 1 4 6 4 1; Row 5: 1 5 10 10 5 1.
5. (a − b)ⁿ: signs alternate (+ − + − …).

*Proof outline (induction on n).* True for n = 1. Assume it for n = k and multiply by (a + b); collecting terms with ⁿCᵣ + ⁿCᵣ₋₁ = ⁿ⁺¹Cᵣ gives the formula for k + 1.

**Worked example.** Expand (x + 2)⁴ using row 4: 1, 4, 6, 4, 1. Terms: x⁴ + 4·x³·2 + 6·x²·4 + 4·x·8 + 16 = x⁴ + 8x³ + 24x² + 32x + 16. Check at x = 1: 3⁴ = 81; 1 + 8 + 24 + 32 + 16 = 81.

**Worked example (simple application).** 11⁴ = (10 + 1)⁴ = 10⁴ + 4·10³ + 6·10² + 4·10 + 1 = 10000 + 4000 + 600 + 40 + 1 = 14641.

**Worked example (small powers).** 98³ = (100 − 2)³ = 10⁶ − 3·10⁴·2 + 3·10²·4 − 8 = 1000000 − 60000 + 1200 − 8 = 941192.

**Common errors.** Forgetting the coefficient of b (like 2⁴ = 16, not 2); omitting the alternating signs in (a − b)ⁿ; miscounting the terms (n + 1, not n).

> **🧠 Mnemonic — Building Pascal's triangle**
> **"Add the shoulders"**
> Each interior entry = the sum of the two entries on its shoulders in the row above.
> *Why it sticks:* the picture of a number standing on two shoulders.

### 2.4F General term and middle term of a binomial expansion [Formative-only]

**Rules / formulas**
- **General term:** Tᵣ₊₁ = ⁿCᵣ aⁿ⁻ʳ bʳ in the expansion of (a + b)ⁿ.
- **Middle term:** if n is even, there is one middle term, the (n/2 + 1)th. If n is odd, there are two, the ((n+1)/2)th and ((n+3)/2)th.
- **Term independent of x:** set the exponent of x in Tᵣ₊₁ to 0 and solve for r.

**Worked example (middle term).** In (x + 1/x)⁶, n = 6 is even, so the middle term is the 4th: T₄ = ⁶C₃ x³ (1/x)³ = 20.

**Worked example (term independent of x).** In (x² + 1/x)⁹: Tᵣ₊₁ = ⁹Cᵣ (x²)⁹⁻ʳ (1/x)ʳ = ⁹Cᵣ x¹⁸⁻²ʳ⁻ʳ = ⁹Cᵣ x¹⁸⁻³ʳ. Set 18 − 3r = 0 ⇒ r = 6. The term is T₇ = ⁹C₆ = 9·8·7/6 = 84.

**Common errors.** Using Tᵣ instead of Tᵣ₊₁ (the r in the combination is one less than the term number); forgetting the two middle terms when n is odd.

> **🧠 Mnemonic — General term**
> **"T-r-plus-one"**
> Tᵣ₊₁ = ⁿCᵣ aⁿ⁻ʳ bʳ — the term number is r + 1, the r on b and in ⁿCᵣ is one less.
> *Why it sticks:* the first term T₁ has r = 0, so term number always runs one ahead of r.

### 2.5 Sequence and Series

**Definition.** A **sequence** is a function whose domain is N (or {1, 2, …, n}); its values a₁, a₂, a₃, … are its terms. A **series** is the sum of the terms of a sequence. A **geometric progression (G.P.)** is a sequence in which every term after the first is the previous term multiplied by a fixed **common ratio** r.

**Key facts**
1. **Arithmetic progression (A.P.):** aₙ = a + (n − 1)d; Sₙ = n/2 [2a + (n − 1)d] = n(a + l)/2.
2. **Arithmetic mean** of a and b: A = (a + b)/2. n A.M.s between a and b: common difference d = (b − a)/(n + 1).
3. **G.P. general term:** aₙ = a rⁿ⁻¹.
4. **Sum of n terms:** Sₙ = a(rⁿ − 1)/(r − 1) for r ≠ 1 (or a(1 − rⁿ)/(1 − r)); Sₙ = na if r = 1.
5. **Infinite G.P.:** if |r| < 1, S∞ = a/(1 − r); it does not converge for |r| ≥ 1.
6. **Geometric mean** of a and b (positive): G = √(ab). n G.M.s between a and b: common ratio r = (b/a)^(1/(n+1)).
7. **Relation between A.M. and G.M.:** A ≥ G for positive a, b, with equality iff a = b. Proof: A − G = (√a − √b)²/2 ≥ 0. Also G² = A × H, so A ≥ G ≥ H.

**Worked example (G.P. sum).** G.P. 3, 6, 12, …, first 8 terms: a = 3, r = 2. S₈ = 3(2⁸ − 1)/(2 − 1) = 3 × 255 = 765.

**Worked example (infinite G.P.).** 8 + 4 + 2 + 1 + …: a = 8, r = 1/2. S∞ = 8/(1 − 1/2) = 8/(1/2) = 16.

**Worked example (means).** Insert 3 A.M.s between 2 and 18: d = (18 − 2)/(3 + 1) = 4. The terms are 2, 6, 10, 14, 18. For a = 4, b = 16: A = 10, G = √64 = 8, and 10 ≥ 8.

**Worked example (general term).** In the G.P. 2, 6, 18, … which term is 1458? 2·3ⁿ⁻¹ = 1458 ⇒ 3ⁿ⁻¹ = 729 = 3⁶ ⇒ n = 7.

**Common errors.** Using the infinite-sum formula when |r| ≥ 1; using Sₙ = a(rⁿ − 1)/(r − 1) when r = 1; counting n AMs with denominator n instead of n + 1.

> **🧠 Mnemonic — Mean ordering**
> **A ≥ G ≥ H — "Always Greater, then Humbler"**
> A.M. ≥ G.M. ≥ H.M. for positive numbers
> *Why it sticks:* alphabetical order A, G, H is also the size order.

> **🧠 Mnemonic — Infinite G.P. sum**
> **"First over one-minus-ratio"**
> S∞ = a/(1 − r), valid only if |r| < 1
> *Why it sticks:* the series fills "what is left" of the unit gap, 1 − r.

### 2.5F Formulae for Σk, Σk² and Σk³ [Formative-only]

**Rules / formulas** (sums of the first n natural numbers)
- Σk = 1 + 2 + … + n = n(n + 1)/2.
- Σk² = 1² + 2² + … + n² = n(n + 1)(2n + 1)/6.
- Σk³ = 1³ + 2³ + … + n³ = [n(n + 1)/2]² = (Σk)².

**Worked example.** Σk² for n = 10: 10 × 11 × 21/6 = 2310/6 = 385. Σk³ for n = 5: (5 × 6/2)² = 15² = 225; direct: 1 + 8 + 27 + 64 + 125 = 225.

**Worked example (a series).** 1·2 + 2·3 + … + n(n + 1) = Σk² + Σk = n(n+1)(2n+1)/6 + n(n+1)/2 = n(n+1)(2n+4)/6 = n(n+1)(n+2)/3. For n = 3: 2 + 6 + 12 = 20; 3·4·5/3 = 20.

**Common errors.** Dropping the (2n + 1) factor; forgetting to square for Σk³; applying the formula starting from k = 0 or from a number other than 1 without subtracting.

> **🧠 Mnemonic — Sum formulas**
> **"n(n+1)/2; times (2n+1)/3 gives squares; square it for cubes"**
> Σk = n(n+1)/2; Σk² = [n(n+1)/2] × (2n+1)/3; Σk³ = [n(n+1)/2]²
> *Why it sticks:* each formula builds on the first one.

### 2.6 Principle of Mathematical Induction [Formative-only]

**Definition.** The **principle of mathematical induction**: a statement P(n) is true for every natural number n if (i) **base case:** P(1) is true; and (ii) **inductive step:** whenever P(k) is true for some k, P(k + 1) is also true. The set of natural numbers is the **least inductive subset** of the reals: the smallest set that contains 1 and contains k + 1 whenever it contains k.

**Key facts**
1. The assumption "P(k) true" is the **inductive hypothesis**; it is assumed, not proved, in the step.
2. The base may start at another integer n₀ (then it holds for all n ≥ n₀).
3. Typical uses: sum formulas, divisibility, inequalities.

**Worked example.** Prove 1 + 3 + 5 + … + (2n − 1) = n².
Base: n = 1: LHS = 1, RHS = 1². True.
Step: assume 1 + 3 + … + (2k − 1) = k². Add the next term (2k + 1): k² + (2k + 1) = (k + 1)². So P(k + 1) holds. Hence true for all n.

**Worked example (divisibility).** Prove 4ⁿ − 1 is divisible by 3. Base: 4 − 1 = 3. Step: assume 4ᵏ − 1 = 3m. Then 4ᵏ⁺¹ − 1 = 4(4ᵏ) − 1 = 4(3m + 1) − 1 = 12m + 3 = 3(4m + 1).

**Common errors.** Skipping the base case; proving the step for a particular k only; using P(k + 1) to prove itself.

> **🧠 Mnemonic — Steps of induction**
> **"Dominoes: first falls, each topples the next"**
> Base case = the first domino falls; Inductive step = if one falls it knocks the next; Conclusion = all fall.
> *Why it sticks:* both conditions are needed — no first push, or a gap, and the chain fails.

---

## Unit III — Coordinate Geometry (12 marks)

### 3.1 Straight Lines

**Definition.** The **slope** (gradient) of a non-vertical line is m = tan θ, where θ is the inclination (angle made with the positive x-axis, measured anticlockwise, 0° ≤ θ < 180°, θ ≠ 90°). For two points (x₁, y₁), (x₂, y₂): m = (y₂ − y₁)/(x₂ − x₁).

**Key facts**
1. Horizontal line: m = 0. Vertical line: slope undefined.
2. **Parallel** lines: m₁ = m₂. **Perpendicular** lines: m₁m₂ = −1.
3. **Angle between two lines** with slopes m₁, m₂: tan θ = |(m₁ − m₂)/(1 + m₁m₂)|. (If 1 + m₁m₂ = 0 the lines are perpendicular.)
4. Three points are collinear iff the slope between any two pairs is equal.
5. **Equations of a line**
   - Parallel to the x-axis at distance b: y = b; parallel to the y-axis at distance a: x = a.
   - **Point-slope:** y − y₁ = m(x − x₁).
   - **Two-point:** y − y₁ = [(y₂ − y₁)/(x₂ − x₁)] (x − x₁).
   - **Slope-intercept:** y = mx + c.
   - **Intercept form:** x/a + y/b = 1 (x-intercept a, y-intercept b).
6. **Distance of a point (x₁, y₁) from the line Ax + By + C = 0:** d = |Ax₁ + By₁ + C| / √(A² + B²).
7. Distance between parallel lines Ax + By + C₁ = 0 and Ax + By + C₂ = 0: |C₁ − C₂| / √(A² + B²).

**Worked example (equation).** Line through (1, 2) and (3, 8): m = (8 − 2)/(3 − 1) = 3. Point-slope: y − 2 = 3(x − 1) ⇒ y = 3x − 1, or 3x − y − 1 = 0.

**Worked example (angle).** Lines with slopes 1 and 3: tan θ = |(1 − 3)/(1 + 1×3)| = |−2/4| = 1/2. θ = tan⁻¹(1/2).

**Worked example (distance).** Distance of (3, 4) from 3x + 4y − 5 = 0: |3×3 + 4×4 − 5| / √(9 + 16) = |9 + 16 − 5|/5 = 20/5 = 4.

**Worked example (intercepts).** Line 2x + 3y = 12 → divide by 12: x/6 + y/4 = 1, so intercepts are 6 and 4.

**Common errors.** Forgetting the modulus in the distance formula; using m₁m₂ = 1 for perpendicular lines; forgetting that the vertical line has no slope; mixing up the sign of c.

> **🧠 Mnemonic — Forms of a line's equation**
> **PTSI — "Please Take Some Ice"**
> P — Point-slope; T — Two-point; S — Slope-intercept; I — Intercept form
> *Why it sticks:* the four forms are named by what you are given: a point and slope, two points, slope and y-cut, or both cuts.

> **🧠 Mnemonic — Parallel and perpendicular slopes**
> **"Parallel: same; Perpendicular: flip and negate"**
> Parallel m₁ = m₂; perpendicular m₂ = −1/m₁
> *Why it sticks:* slope 2/3 becomes −3/2 — turn the fraction upside down and change the sign.

### 3.1F Normal form and general equation of a line [Formative-only]

**Definition.** The **general equation** of a line is Ax + By + C = 0 (A, B not both zero). The **normal form** is x cos ω + y sin ω = p, where p > 0 is the perpendicular distance from the origin and ω is the angle the perpendicular makes with the positive x-axis.

**Key facts**
1. From Ax + By + C = 0: slope = −A/B; x-intercept = −C/A; y-intercept = −C/B.
2. To reach normal form, write the equation as Ax + By = −C, make the right side positive, then divide by √(A² + B²).

**Worked example.** Reduce x + √3 y = 4 to normal form. √(1 + 3) = 2. Divide by 2: (1/2)x + (√3/2)y = 2. So cos ω = 1/2, sin ω = √3/2 ⇒ ω = 60°, p = 2.

**Worked example.** Line 3x − 4y + 8 = 0: slope = −3/(−4) = 3/4; x-intercept = −8/3; y-intercept = −8/(−4) = 2.

**Common errors.** Forgetting to make p positive before reading ω; dividing by A + B instead of √(A² + B²).

### 3.2 Conic Sections

**Definition.** A **conic** is the curve obtained by cutting a double right circular cone with a plane. Let β be the semi-vertical angle of the cone and α the angle between the plane and the axis. Plane not through the vertex: circle (α = 90°), ellipse (β < α < 90°), parabola (α = β), hyperbola (0 ≤ α < β). Plane through the vertex gives **degenerate conics**: a point, a straight line, or a pair of intersecting lines.

**Key facts (standard forms)**

| Conic | Equation | Foci / focus | Axes / vertex | Latus rectum | e |
|---|---|---|---|---|---|
| Circle | (x − h)² + (y − k)² = r² | centre (h, k) | radius r | — | 0 |
| Parabola | y² = 4ax | (a, 0); directrix x = −a | vertex (0, 0) | 4a | 1 |
| Ellipse (a > b) | x²/a² + y²/b² = 1 | (±c, 0), c² = a² − b² | major 2a, minor 2b | 2b²/a | c/a < 1 |
| Hyperbola | x²/a² − y²/b² = 1 | (±c, 0), c² = a² + b² | transverse 2a, conjugate 2b | 2b²/a | c/a > 1 |

1. Other parabolas: y² = −4ax (opens left), x² = 4ay (opens up), x² = −4ay (opens down).
2. Circle: x² + y² + 2gx + 2fy + c = 0 has centre (−g, −f) and radius √(g² + f² − c).
3. Ellipse: vertices (±a, 0); when the major axis is vertical, x²/b² + y²/a² = 1 with foci (0, ±c).
4. Hyperbola: vertices (±a, 0); asymptotes y = ±(b/a)x.
5. Definition by focus-directrix: the ratio of the distance from the focus to that from the directrix is the eccentricity e.
6. Ellipse is a "squashed circle": e → 0 gives a circle. Hyperbola e > 1 gets flatter as e grows.

**Worked example (parabola).** y² = 12x: 4a = 12 ⇒ a = 3. Focus (3, 0); directrix x = −3; length of latus rectum = 12.

**Worked example (ellipse).** x²/25 + y²/9 = 1: a² = 25, b² = 9, a = 5, b = 3. c² = 25 − 9 = 16 ⇒ c = 4. Foci (±4, 0); e = 4/5; major axis = 10, minor axis = 6; latus rectum = 2b²/a = 2×9/5 = 18/5.

**Worked example (hyperbola).** x²/16 − y²/9 = 1: a = 4, b = 3. c² = 16 + 9 = 25 ⇒ c = 5. Foci (±5, 0); e = 5/4; transverse axis = 8; latus rectum = 2×9/4 = 9/2.

**Worked example (circle).** x² + y² − 6x + 4y − 12 = 0. Complete the squares: (x − 3)² + (y + 2)² = 12 + 9 + 4 = 25. Centre (3, −2), radius 5.

**Common errors.** Using c² = a² + b² for an ellipse; reading the latus rectum of the parabola as a rather than 4a; taking a² as the smaller denominator in an ellipse (a² is the larger); forgetting to complete the square before reading a circle's centre.

> **🧠 Mnemonic — c² relation**
> **"Ellipse Minus, Hyperbola Plus"**
> Ellipse: c² = a² − b²; Hyperbola: c² = a² + b²
> *Why it sticks:* an ellipse is closed in (foci inside, c < a); a hyperbola opens out (c > a).

> **🧠 Mnemonic — Eccentricity order**
> **E–P–H: "<, =, >"**
> Ellipse e < 1; Parabola e = 1; Hyperbola e > 1
> *Why it sticks:* the alphabetical order E, P, H is the size order of e.

### 3.3 Introduction to Three-dimensional Geometry

**Definition.** In 3-D, three mutually perpendicular lines through the origin O are the **coordinate axes** (x, y, z); the planes they determine pairwise (xy-, yz-, zx-planes) are the **coordinate planes**. A point P has **coordinates** (x, y, z), the signed distances from the three planes.

**Key facts**
1. The three planes divide space into **8 octants**.
2. Axes: x-axis points (x, 0, 0); y-axis (0, y, 0); z-axis (0, 0, z). Planes: xy-plane has z = 0; yz-plane x = 0; zx-plane y = 0.
3. **Distance formula:** PQ = √[(x₂ − x₁)² + (y₂ − y₁)² + (z₂ − z₁)²]. Distance from origin: √(x² + y² + z²).
4. Midpoint of PQ: ((x₁ + x₂)/2, (y₁ + y₂)/2, (z₁ + z₂)/2).

**Worked example.** Distance between A(1, 2, 3) and B(4, 6, 15): differences 3, 4, 12. 3² + 4² + 12² = 9 + 16 + 144 = 169. AB = √169 = 13.

**Worked example (collinear check).** P(0, 7, −7), Q(1, 4, −5), R(−1, 10, −9). PQ² = 1² + 3² + 2² = 1 + 9 + 4 = 14, so PQ = √14. PR² = 1² + 3² + 2² = 14, so PR = √14. QR² = 2² + 6² + 4² = 4 + 36 + 16 = 56, so QR = 2√14. Since PQ + PR = √14 + √14 = 2√14 = QR, the points are collinear, with P between Q and R.

**Common errors.** Dropping the z-term in the distance; wrong signs for points in other octants; confusing the xy-plane (z = 0) with the z-axis.

### 3.3F Section formula in 3-D [Formative-only]

**Rules / formulas**
- **Internal division** of A(x₁, y₁, z₁) and B(x₂, y₂, z₂) in the ratio m : n: P = ((m x₂ + n x₁)/(m + n), (m y₂ + n y₁)/(m + n), (m z₂ + n z₁)/(m + n)).
- **External division:** replace m + n by m − n and the sums by (m x₂ − n x₁) etc.
- Midpoint is the special case m = n = 1. The centroid of a triangle with vertices (xᵢ, yᵢ, zᵢ) is ((x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3, (z₁+z₂+z₃)/3).

**Worked example.** Divide A(2, 3, 4) and B(5, 9, 10) internally in the ratio 1 : 2. x = (1×5 + 2×2)/3 = 9/3 = 3. y = (1×9 + 2×3)/3 = 15/3 = 5. z = (1×10 + 2×4)/3 = 18/3 = 6. P = (3, 5, 6). Check: AP = 1/3 of AB: each coordinate has moved 1/3 of the way (2 → 3 is 1/3 of 3, etc.).

**Common errors.** Pairing m with the wrong endpoint (m multiplies the coordinate of B, n the coordinate of A); using m + n for external division.

> **🧠 Mnemonic — Section formula**
> **"Cross-pair: m goes with the far end"**
> For ratio m : n from A to B: coordinate = (m·B + n·A)/(m + n)
> *Why it sticks:* the larger m pulls the point toward B; so B gets the weight m.

---

## Unit IV — Calculus (8 marks)

### 4.1 Limits and Derivatives

**Definition.** The **limit** of f(x) as x → a is L (written lim f(x) = L) if f(x) gets arbitrarily close to L as x gets close to a (from both sides). Left-hand and right-hand limits must agree. The **derivative** of f at x is f′(x) = lim (h → 0) [f(x + h) − f(x)] / h. Geometrically, f′(a) is the slope of the tangent at x = a; physically it is the instantaneous rate of change (for a distance function, the velocity).

**Key facts / Rules**
1. **Algebra of limits:** limit of sum, difference, product, quotient (denominator limit ≠ 0) = sum, difference, product, quotient of limits; lim [c f(x)] = c lim f(x).
2. **Standard limits:**
   - lim (x → a) (xⁿ − aⁿ)/(x − a) = n aⁿ⁻¹.
   - lim (x → 0) sin x / x = 1 (x in radians); lim (x → 0) (1 − cos x)/x = 0; lim (x → 0) tan x / x = 1.
   - lim (x → 0) (eˣ − 1)/x = 1; lim (x → 0) log(1 + x)/x = 1.
3. **Derivatives of standard functions:** d(c)/dx = 0; d(xⁿ)/dx = n xⁿ⁻¹; d(sin x) = cos x; d(cos x) = −sin x; d(tan x) = sec²x; d(cot x) = −cosec²x; d(sec x) = sec x tan x; d(cosec x) = −cosec x cot x.
4. **Rules:** (u ± v)′ = u′ ± v′; **product** (uv)′ = u′v + uv′; **quotient** (u/v)′ = (v u′ − u v′)/v².
5. A function differentiable at a point is continuous there (not conversely).

**Worked example (limit by factorising).** lim (x → 3) (x² − 9)/(x − 3) = lim (x + 3) = 6. (Direct substitution gives 0/0, so cancel first.)

**Worked example (trigonometric limit).** lim (x → 0) sin 3x / x = lim 3 · (sin 3x)/(3x) = 3 × 1 = 3.

**Worked example (1 − cos x).** lim (x → 0) (1 − cos x)/x² = lim 2 sin²(x/2)/x² = lim (2/4)[sin(x/2)/(x/2)]² = (1/2) × 1 = 1/2.

**Worked example (first principles).** f(x) = x²: f′(x) = lim [(x + h)² − x²]/h = lim (2xh + h²)/h = lim (2x + h) = 2x.

**Worked example (product rule).** y = x² sin x. u = x², v = sin x. y′ = 2x sin x + x² cos x.

**Worked example (quotient rule).** y = sin x / x. y′ = (x cos x − sin x · 1)/x² = (x cos x − sin x)/x².

**Worked example (rate of change).** Distance s = 5t² + 2 metres. Velocity v = ds/dt = 10t; at t = 3 s, v = 30 m/s.

**Common errors.** Substituting into a 0/0 form and stopping; using degrees in lim sin x / x = 1; writing (uv)′ = u′v′; applying the quotient rule with the numerator and denominator swapped or sign reversed; forgetting the minus in the derivatives of the "co" functions.

> **🧠 Mnemonic — Standard limits**
> **"Sine over x is one; one-minus-cos over x is zero; xⁿ − aⁿ gives n aⁿ⁻¹"**
> sin x/x → 1; (1 − cos x)/x → 0; (xⁿ − aⁿ)/(x − a) → n aⁿ⁻¹
> *Why it sticks:* three one-line facts cover most 0/0 forms.

> **🧠 Mnemonic — First-principles steps**
> **F–S–L: Form, Simplify, Limit**
> F — Form the difference quotient [f(x+h) − f(x)]/h; S — Simplify to cancel h; L — take the Limit h → 0
> *Why it sticks:* h cannot be put to zero until it has been cancelled.

> **🧠 Mnemonic — Product and quotient rules**
> **Product: "First d-second plus second d-first". Quotient: "Low d-high minus high d-low, over low squared"**
> (uv)′ = u v′ + v u′; (u/v)′ = (v u′ − u v′)/v², with u = high (numerator) and v = low (denominator)
> *Why it sticks:* the chant has a rhythm and fixes the order and the minus sign.

> **🧠 Mnemonic — Derivatives of trigonometric functions**
> **"Co-functions take a minus"**
> (sin)′ = cos, (tan)′ = sec², (sec)′ = sec tan — positive; (cos)′ = −sin, (cot)′ = −cosec², (cosec)′ = −cosec cot — negative
> *Why it sticks:* every function starting with "co" gets a minus sign.

### 4.1F Derivatives of composite functions — chain rule [Formative-only]

**Definition.** If y = f(u) and u = g(x), then **dy/dx = (dy/du) × (du/dx)**; equivalently [f(g(x))]′ = f′(g(x)) · g′(x).

**Key facts**
1. Work from the outside in: differentiate the outer function leaving the inner untouched, then multiply by the derivative of the inner.
2. Combined with the power rule: d[(g(x))ⁿ]/dx = n (g(x))ⁿ⁻¹ g′(x).

**Worked example.** y = sin 3x. Outer = sin, inner = 3x. y′ = cos 3x × 3 = 3 cos 3x.

**Worked example.** y = (x² + 1)⁵. y′ = 5(x² + 1)⁴ × 2x = 10x(x² + 1)⁴.

**Common errors.** Forgetting to multiply by the derivative of the inner function; differentiating the inner function inside the outer one.

> **🧠 Mnemonic — Chain rule**
> **"Outer prime, inner stays, times inner prime"**
> d/dx f(g(x)) = f′(g(x)) · g′(x)
> *Why it sticks:* peel the layers like an onion — outer first, then multiply inwards.

---

## Unit V — Statistics and Probability (12 marks)

### 5.1 Statistics

**Definition.** **Measures of dispersion** show how spread out data are about a central value. The **range** is the largest minus the smallest observation. The **mean deviation** about a is the mean of the absolute deviations |xᵢ − a|. The **variance** σ² is the mean of the squared deviations from the arithmetic mean; the **standard deviation** σ = √variance.

**Rules / formulas**

| Quantity | Ungrouped data (n values) | Discrete frequency data (N = Σf) |
|---|---|---|
| Mean x̄ | Σx/n | Σfx/N |
| Mean deviation about mean | Σ\|x − x̄\|/n | Σf\|x − x̄\|/N |
| Variance σ² | Σ(x − x̄)²/n = Σx²/n − x̄² | Σf(x − x̄)²/N = Σfx²/N − x̄² |
| Standard deviation | σ = √σ² | σ = √σ² |

1. **Range** = maximum − minimum. Coefficient of range = (max − min)/(max + min).
2. **Mean deviation about the median** M: Σ|x − M|/n; it is least when taken about the median.
3. **Continuous (grouped) data:** use class-marks (mid-points) as x; MD = Σf|x − x̄|/N; shortcut with assumed mean A and class width h: with yᵢ = (xᵢ − A)/h, σ = (h/N)√(NΣfy² − (Σfy)²).
4. **Coefficient of variation** C.V. = (σ/x̄) × 100; used to compare variability — the series with the smaller C.V. is more consistent.
5. Adding a constant to every value leaves σ unchanged; multiplying every value by k multiplies σ by |k|.

**Worked example (ungrouped).** Data: 6, 7, 10, 12, 13, 4, 8, 12 (n = 8). Σx = 72, x̄ = 72/8 = 9. Deviations x − 9: −3, −2, 1, 3, 4, −5, −1, 3. Absolute: 3, 2, 1, 3, 4, 5, 1, 3, sum 22. Mean deviation = 22/8 = 2.75. Squares: 9, 4, 1, 9, 16, 25, 1, 9, sum 74. σ² = 74/8 = 9.25; σ = √9.25 ≈ 3.04. Check by shortcut: Σx² = 36 + 49 + 100 + 144 + 169 + 16 + 64 + 144 = 722; 722/8 − 9² = 90.25 − 81 = 9.25 ✓.

**Worked example (grouped, discrete).** x: 3, 5, 7, 9; f: 2, 3, 3, 2; N = 10. Σfx = 6 + 15 + 21 + 18 = 60 ⇒ x̄ = 6. Deviations: −3, −1, 1, 3. Σf|d| = 2×3 + 3×1 + 3×1 + 2×3 = 18 ⇒ MD = 1.8. Σfd² = 2×9 + 3×1 + 3×1 + 2×9 = 42 ⇒ σ² = 4.2, σ = √4.2 ≈ 2.05.

**Worked example (C.V.).** Series A: x̄ = 50, σ = 5 ⇒ C.V. = 10%. Series B: x̄ = 40, σ = 6 ⇒ C.V. = 15%. A is more consistent.

**Common errors.** Dividing the sum of deviations by n − 1 (not required in Class XI); dropping the absolute value in mean deviation (Σ(x − x̄) = 0 always); forgetting the frequency in the grouped sums; subtracting x̄ instead of x̄² in the variance shortcut.

> **🧠 Mnemonic — Variance shortcut**
> **"Mean of squares minus square of mean"**
> σ² = Σx²/n − (x̄)²
> *Why it sticks:* the phrase reads like the formula; the order "squares-then-mean" versus "mean-then-square" is the difference.

> **🧠 Mnemonic — Mean deviation steps**
> **M-D-A-M: Mean, Deviate, Absolute, Mean**
> Find the mean; take deviations; make them absolute; average them.
> *Why it sticks:* the acronym "MDAM" repeats the word mean at both ends.

### 5.2 Probability

**Definition.** A **random experiment** has outcomes that cannot be predicted with certainty. An **event** is a subset of the sample space S. For equally likely outcomes, **P(E) = n(E)/n(S)**. Axiomatic (set-theoretic) probability assigns to each outcome ωᵢ a number P(ωᵢ) with 0 ≤ P(ωᵢ) ≤ 1 and ΣP(ωᵢ) = 1; P(E) is the sum of P(ωᵢ) for ωᵢ in E.

**Key facts**
1. **Events as sets:** 'not A' = A′ (complement); 'A and B' = A ∩ B; 'A or B' = A ∪ B.
2. **Mutually exclusive** events cannot occur together: A ∩ B = ∅. **Exhaustive** events: their union is S (E₁ ∪ E₂ ∪ … = S).
3. Impossible event ∅ has P = 0; sure event S has P = 1; 0 ≤ P(E) ≤ 1.
4. **Odds** in favour = P(E) : P(E′).

**Rules / formulas**
- P(A′) = 1 − P(A).
- **Addition rule:** P(A ∪ B) = P(A) + P(B) − P(A ∩ B). For mutually exclusive events: P(A ∪ B) = P(A) + P(B).
- P(A − B) = P(A ∩ B′) = P(A) − P(A ∩ B).
- P(neither A nor B) = 1 − P(A ∪ B).

**Worked example (two dice).** Probability that the sum is 8: n(S) = 36. Favourable: (2,6), (3,5), (4,4), (5,3), (6,2) = 5. P = 5/36.

**Worked example (cards).** P(king or heart) from a 52-card pack: P(K) = 4/52, P(H) = 13/52, P(K ∩ H) = 1/52. P = 4/52 + 13/52 − 1/52 = 16/52 = 4/13.

**Worked example (set-theoretic).** P(A) = 0.5, P(B) = 0.3, P(A ∩ B) = 0.1. P(A ∪ B) = 0.5 + 0.3 − 0.1 = 0.7. P(neither) = 1 − 0.7 = 0.3. P(A only) = 0.5 − 0.1 = 0.4.

**Worked example (at least one).** Three coins are tossed. P(at least one head) = 1 − P(no head) = 1 − 1/8 = 7/8.

**Common errors.** Adding probabilities of overlapping events without subtracting the intersection; treating outcomes as equally likely when they are not (e.g. sum of two dice 2…12 are not equally likely); getting P > 1 or negative; confusing mutually exclusive with exhaustive.

> **🧠 Mnemonic — Addition rule**
> **"Add, then undo the double count"**
> P(A ∪ B) = P(A) + P(B) − P(A ∩ B)
> *Why it sticks:* the overlap is counted in both P(A) and P(B), so subtract it once.

> **🧠 Mnemonic — Event words to set symbols**
> **"Not = prime, And = ∩ (cap), Or = ∪ (cup)"**
> 'not A' → A′; 'A and B' → A ∩ B; 'A or B' → A ∪ B
> *Why it sticks:* the cup ∪ collects everything; the cap ∩ covers only what is under both.

### 5.2F Random experiments, outcomes and sample space (set representation) [Formative-only]

**Definition.** A **random experiment** is a repeatable process whose result is one of several possible **outcomes**. The **sample space** S is the set of all possible outcomes; each outcome is a **sample point**.

**Key facts**
1. Toss one coin: S = {H, T}; n(S) = 2.
2. Toss two coins: S = {HH, HT, TH, TT}; n(S) = 4. Three coins: n(S) = 2³ = 8.
3. Throw one die: S = {1, 2, 3, 4, 5, 6}. Two dice: n(S) = 36 ordered pairs.
4. An **event** is any subset of S; the **simple event** has one sample point.

**Worked example.** Two coins tossed: event E = "at least one head" = {HH, HT, TH}. n(E) = 3, n(S) = 4, P(E) = 3/4.

**Common errors.** Writing {HT, TH} as one outcome (they are different); omitting ordering when listing outcomes of a die pair.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Number sets in order of inclusion | N W Z Q R — "Never Walk Zig-zag, Quickly Run" | Natural, Whole, Integers, Rationals, Reals |
| 2 | Interval brackets | "Square keeps, round rejects" | [ ] includes the endpoint; ( ) excludes it |
| 3 | Function types | "I Can Plot Real Math, Sir; Every Line Goes" | Identity, Constant, Polynomial, Rational, Modulus, Signum, Exponential, Logarithmic, Greatest-integer |
| 4 | Domain, co-domain, range | D–C–R: Departs, Catalogue, Results | Inputs; allowed outputs; outputs actually produced |
| 5 | Signs in quadrants | ASTC — "All Students Take Coffee" | All (I), Sine (II), Tan (III), Cos (IV) positive |
| 6 | Sines of standard angles | √0, √1, √2, √3, √4 over 2 | sin 0°, 30°, 45°, 60°, 90° = 0, 1/2, 1/√2, √3/2, 1; cos reversed |
| 7 | Trigonometric ratios | SOH-CAH-TOA | Sin = O/H; Cos = A/H; Tan = O/A |
| 8 | Addition formulas | "Sine: sin-cos, cos-sin, same sign; Cosine: cos-cos, sin-sin, opposite sign" | sin(x+y) = sin x cos y + cos x sin y; cos(x+y) = cos x cos y − sin x sin y |
| 9 | General solutions | "Sine alternates, Cosine doubles-and-plus-minuses, Tan plain" | nπ + (−1)ⁿa; 2nπ ± a; nπ + a |
| 10 | Powers of i | "i, −1, −i, 1 — repeat" | i¹ = i, i² = −1, i³ = −i, i⁴ = 1 |
| 11 | Nature of roots | "D > 0 two real, D = 0 twin, D < 0 conjugate pair" | Discriminant decides the root type |
| 12 | Modulus inequalities | "Less-than is between, greater-than is beyond" | \|x\| < a ⇒ −a < x < a; \|x\| > a ⇒ x < −a or x > a |
| 13 | Counting principle | "AND multiplies, OR adds" | Successive steps multiply; alternatives add |
| 14 | P versus C | P = Place, C = Choose | Order matters vs order does not |
| 15 | Pascal's triangle | "Add the shoulders" | Each entry = sum of the two above |
| 16 | General term | "T-r-plus-one" | Tᵣ₊₁ = ⁿCᵣ aⁿ⁻ʳ bʳ |
| 17 | Mean ordering | A ≥ G ≥ H | A.M. ≥ G.M. ≥ H.M. |
| 18 | Infinite G.P. sum | "First over one-minus-ratio" | S∞ = a/(1 − r), \|r\| < 1 |
| 19 | Σk, Σk², Σk³ | "n(n+1)/2; times (2n+1)/3 gives squares; square it for cubes" | n(n+1)/2; n(n+1)(2n+1)/6; [n(n+1)/2]² |
| 20 | Induction | "Dominoes: first falls, each topples the next" | Base case; inductive step; conclusion |
| 21 | Line equation forms | PTSI — "Please Take Some Ice" | Point-slope, Two-point, Slope-intercept, Intercept |
| 22 | Parallel/perpendicular slopes | "Parallel: same; Perpendicular: flip and negate" | m₁ = m₂; m₁m₂ = −1 |
| 23 | c² relation for conics | "Ellipse Minus, Hyperbola Plus" | c² = a² − b²; c² = a² + b² |
| 24 | Eccentricity order | E–P–H: <, =, > | Ellipse e < 1; Parabola e = 1; Hyperbola e > 1 |
| 25 | Section formula | "Cross-pair: m goes with the far end" | (m·B + n·A)/(m + n) |
| 26 | Standard limits | "Sine over x is one; one-minus-cos over x is zero; xⁿ − aⁿ gives n aⁿ⁻¹" | sin x/x → 1; (1 − cos x)/x → 0; n aⁿ⁻¹ |
| 27 | First principles | F–S–L: Form, Simplify, Limit | Difference quotient; cancel h; h → 0 |
| 28 | Product and quotient rules | "First d-second plus second d-first"; "Low d-high minus high d-low, over low squared" | uv′ + vu′; (vu′ − uv′)/v² |
| 29 | Trig derivatives | "Co-functions take a minus" | cos, cot, cosec derivatives are negative |
| 30 | Chain rule | "Outer prime, inner stays, times inner prime" | f′(g(x)) · g′(x) |
| 31 | Variance shortcut | "Mean of squares minus square of mean" | σ² = Σx²/n − x̄² |
| 32 | Mean deviation steps | M-D-A-M: Mean, Deviate, Absolute, Mean | Mean; deviations; absolute values; average |
| 33 | Addition rule of probability | "Add, then undo the double count" | P(A) + P(B) − P(A ∩ B) |
| 34 | Event words to set symbols | "Not = prime, And = cap, Or = cup" | A′; A ∩ B; A ∪ B |

---

## Sources
- Parent syllabus: `../ML_Class-11_Science-PCM.md` §3.3 (CBSE Curriculum 2026-27, Secondary Curriculum Part 2, adopted by MBOSE Notification No. 51 of 16 June 2026).
- Mathematics Textbook for Class XI, NCERT (Meghalaya Edition); NCERT Class XI Mathematics for standard results and definitions.
- Mathematics Exemplar Problems for Class XI and Mathematics Lab Manual Class XI, NCERT.
