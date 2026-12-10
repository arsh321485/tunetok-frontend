---
notes_for: school|UP|Class-10
board: UPMSP
level: Class 10 (Secondary / Board)
subject: Mathematics (928)
textbook: Mathematics, Class 10 (NCERT)
session: 2026-27
units_covered: 7
mnemonic_count: 27
last_written: 2026-10-08
---

# UPMSP Class 10 — Mathematics: Complete Study Notes
*Based on the syllabus in `../UP_Class-10.md` §3.1 · Textbook: NCERT Mathematics, Class 10*

## How to use these notes
Each of the seven units in §3.1 is a `##` section. Because the syllabus names only units, the standard NCERT Class 10 chapters are taught as `###` sub-topics under the unit they naturally belong to. Every sub-topic has definition, key facts, rules, a worked example, common errors and (where there is a list or sequence) a mnemonic. All mnemonics are collected in the Master List at the end. Marks: theory 70 (I=5, II=18, III=5, IV=12, V=10, VI=10, VII=10) + project 30.

> ⚠️ Unverified — chapter-to-unit mapping. UPMSP publishes marks per unit, not per chapter. The placement of chapters below follows the natural NCERT grouping (Real Numbers under Number system; Polynomials, Linear equations, Quadratics, AP under Algebra; and so on). Also unverified: whether UPMSP retains the deleted/rationalised portions (Constructions, Area of a triangle in coordinate geometry, some Statistics portions); notes flag these where relevant.

---

## Unit I — Number System (5 marks)

### 1.1 Real Numbers

**Definition.** A **real number** is any rational or irrational number. A **rational number** can be written p/q (q ≠ 0, p and q integers); an **irrational number** cannot (e.g. √2, √3, π). **Euclid's division lemma:** for positive integers a and b there exist unique integers q and r with a = bq + r, 0 ≤ r < b.

**Key facts**
1. Euclid's division algorithm finds the HCF of two positive integers: apply the lemma repeatedly until the remainder is 0; the last non-zero divisor is the HCF.
2. **Fundamental Theorem of Arithmetic:** every composite number can be expressed (factorised) as a product of primes, and this factorisation is unique apart from the order of the primes.
3. For two positive integers a and b: **HCF(a, b) × LCM(a, b) = a × b**. (This product rule holds for two numbers only, not three.)
4. HCF = product of the **smallest** power of each common prime factor; LCM = product of the **greatest** power of each prime factor present.
5. If a prime p divides a², then p divides a. Used to prove that √2, √3, √5 are irrational.
6. The sum or difference of a rational and an irrational number is irrational; the product or quotient of a non-zero rational and an irrational is irrational.
7. **Decimal expansions:** x = p/q (in lowest terms) has a **terminating** expansion if and only if q = 2ⁿ5ᵐ (n, m ≥ 0); otherwise it is **non-terminating repeating**. Irrationals have non-terminating non-repeating expansions.

**Rules**
- Division lemma form: dividend = divisor × quotient + remainder.
- Proof by contradiction for irrationality: assume √p = a/b with a, b coprime, square, show p divides both.

**Worked example 1 (Euclid's algorithm).** Find HCF(135, 225).
225 = 135 × 1 + 90; 135 = 90 × 1 + 45; 90 = 45 × 2 + 0. Last non-zero divisor = 45, so HCF = 45.

**Worked example 2 (HCF/LCM by factorisation).** 96 = 2⁵ × 3; 404 = 2² × 101. HCF = 2² = 4. LCM = 2⁵ × 3 × 101 = 9696. Check: 4 × 9696 = 38784 = 96 × 404 (96 × 404 = 38784). ✓

**Worked example 3 (irrationality).** Prove √2 is irrational. Suppose √2 = a/b, a and b coprime integers, b ≠ 0. Then a² = 2b², so 2 divides a², hence 2 divides a; write a = 2c. Then 4c² = 2b², b² = 2c², so 2 divides b. Now 2 divides both a and b, contradicting that they are coprime. So √2 is irrational.

**Worked example 4 (decimals).** 13/3125: 3125 = 5⁵, so the expansion terminates. 17/6: 6 = 2 × 3, the factor 3 is present, so it is non-terminating repeating.

**Common errors**
- Applying HCF × LCM = product to three numbers.
- Taking the *greatest* power for HCF (it is the smallest of the common primes).
- Forgetting to reduce p/q to lowest terms before testing the denominator.
- Saying "√2 + 3 is rational because 3 is rational".

> **🧠 Mnemonic — HCF vs LCM powers**
> **HS-LG**
> H — HCF takes common primes only
> S — with the Smallest power
> L — LCM takes all primes
> G — with the Greatest power
> *Why it sticks:* "HCF Shrinks, LCM Grows" — the HCF can never exceed either number, the LCM can never be smaller than either.

> **🧠 Mnemonic — Proving irrationality by contradiction**
> **ACES**
> A — Assume √p = a/b is rational
> C — Coprime a and b (lowest terms)
> E — Equate by squaring: a² = p·b²
> S — Spot the contradiction (p divides both)
> *Why it sticks:* the assumption "ACES" the proof by being knocked down.

> **🧠 Mnemonic — Terminating decimals**
> **Two-Five = Ten**
> The denominator may contain only 2s and 5s — the prime factors of 10 — for the decimal to stop.
> *Why it sticks:* a decimal system is built on 10 = 2 × 5, so only those primes divide cleanly.

---

## Unit II — Algebra (18 marks)

### 2.1 Polynomials

**Definition.** A **polynomial** in x is an expression a₀xⁿ + a₁xⁿ⁻¹ + … + aₙ with non-negative integer powers. Degree 1 = linear, 2 = quadratic, 3 = cubic. A **zero** of p(x) is a value k with p(k) = 0; geometrically it is the x-coordinate where the graph of y = p(x) meets the x-axis.

**Key facts**
1. A linear polynomial has at most 1 zero, a quadratic at most 2, a cubic at most 3 (a polynomial of degree n has at most n zeros).
2. The graph of a quadratic is a **parabola**: opens upward if a > 0, downward if a < 0. It cuts the x-axis in 2, 1 or 0 points.
3. The graph of a cubic cuts the x-axis in at most 3 points.

**Rules / formulas**
- Quadratic ax² + bx + c with zeros α, β: **α + β = −b/a; αβ = c/a.**
- Quadratic from zeros: x² − (sum)x + (product).
- Cubic ax³ + bx² + cx + d with zeros α, β, γ: **α + β + γ = −b/a; αβ + βγ + γα = c/a; αβγ = −d/a.**
- **Division algorithm for polynomials:** p(x) = g(x) × q(x) + r(x), where r(x) = 0 or deg r < deg g.

**Worked example 1.** Find zeros of x² − 2x − 8 and verify the relations. x² − 2x − 8 = (x − 4)(x + 2), zeros 4 and −2. Sum = 2 = −(−2)/1 ✓. Product = −8 = −8/1 ✓.

**Worked example 2.** Quadratic with sum of zeros 3 and product −2: x² − 3x − 2.

**Worked example 3 (division).** Divide 2x² + 3x + 1 by x + 2: quotient 2x − 1, remainder 3. Check: (x + 2)(2x − 1) + 3 = 2x² + 3x − 2 + 3 = 2x² + 3x + 1 ✓.

**Common errors**
- Writing the sum of zeros as b/a (sign lost).
- Writing αβγ = d/a for a cubic (it is −d/a).
- Forgetting to arrange dividend and divisor in descending powers, or leaving gaps without 0 coefficients.

> **🧠 Mnemonic — Sum and product of zeros (quadratic)**
> **"Minus-Bee over A; See over A"**
> Sum = −b/a
> Product = c/a
> *Why it sticks:* the sound "Bee-minus, See-plain" mirrors the alphabet order b then c.

> **🧠 Mnemonic — Cubic relations: signs alternate**
> **− + −**
> Σα = −b/a, Σαβ = +c/a, αβγ = −d/a
> *Why it sticks:* signs alternate starting from minus, with the coefficient letters b, c, d in order.

### 2.2 Pair of Linear Equations in Two Variables

**Definition.** Two equations a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0 form a **pair of linear equations in two variables**. A **solution** is an ordered pair (x, y) satisfying both.

**Key facts**
1. **Consistent** pair: has at least one solution; **inconsistent**: none.
2. Graphically: intersecting lines (unique solution), coincident lines (infinitely many), parallel lines (no solution).
3. Methods: graphical, **substitution**, **elimination**, **cross-multiplication**.

**Rules (condition table)**

| Ratios | Lines | Solutions |
|---|---|---|
| a₁/a₂ ≠ b₁/b₂ | intersect | exactly one |
| a₁/a₂ = b₁/b₂ = c₁/c₂ | coincident | infinitely many |
| a₁/a₂ = b₁/b₂ ≠ c₁/c₂ | parallel | none |

Cross-multiplication: x = (b₁c₂ − b₂c₁)/(a₁b₂ − a₂b₁), y = (c₁a₂ − c₂a₁)/(a₁b₂ − a₂b₁).

**Worked example 1 (elimination).** 2x + 3y = 11 and 2x − 4y = −24. Subtract: 7y = 35, y = 5. Then 2x = 11 − 15 = −4, x = −2. Check second: −4 − 20 = −24 ✓.

**Worked example 2 (word problem).** Two numbers sum to 27 and differ by 5: x + y = 27, x − y = 5; add: 2x = 32, x = 16, y = 11.

**Worked example 3 (consistency).** For which k does kx + 3y = k − 3, 12x + ky = k have no solution? Need k/12 = 3/k ≠ (k−3)/k. k² = 36, k = ±6. For k = 6: (k−3)/k = 1/2, and k/12 = 1/2 — equal, so infinitely many. For k = −6: k/12 = −1/2, (k−3)/k = 3/2, different, so no solution. Answer k = −6.

**Common errors**
- Adding instead of subtracting when the signs of a coefficient are the same (and vice versa).
- Confusing the "parallel" and "coincident" ratio conditions.
- Not verifying the solution in the *original* equation.

> **🧠 Mnemonic — Consistency of linear pair**
> **"Different → One; All equal → Many; Two equal → None"**
> a₁/a₂ ≠ b₁/b₂ → One solution
> all three ratios equal → Many (coincident)
> only the first two equal → None (parallel)
> *Why it sticks:* the odd one out (c) is what keeps parallel lines apart.

### 2.3 Quadratic Equations

**Definition.** A **quadratic equation** is ax² + bx + c = 0, a ≠ 0. Its roots are the zeros of ax² + bx + c.

**Key facts**
1. Methods: factorisation, completing the square, quadratic formula.
2. **Discriminant** D = b² − 4ac decides the nature of roots.
3. Roots are real only if D ≥ 0.

**Rules**
- **x = [−b ± √(b² − 4ac)] / 2a**
- D > 0: two distinct real roots; D = 0: two equal real roots (x = −b/2a); D < 0: no real roots.

**Worked example 1.** Solve 2x² − 7x + 3 = 0. Split middle term: 2x² − 6x − x + 3 = 2x(x − 3) − 1(x − 3) = (2x − 1)(x − 3). Roots: ½ and 3.

**Worked example 2 (formula).** x² + 4x − 1 = 0: D = 16 + 4 = 20, x = (−4 ± √20)/2 = −2 ± √5.

**Worked example 3 (word problem).** The product of two consecutive positive integers is 306. x(x + 1) = 306, x² + x − 306 = 0, (x + 18)(x − 17) = 0, x = 17 (reject −18). Integers: 17 and 18.

**Worked example 4 (nature of roots).** Find k so that 2x² + kx + 3 = 0 has equal roots: k² − 24 = 0, k = ±2√6.

**Common errors**
- Dropping the 2a in the denominator (dividing only part of the numerator).
- Forgetting to reject negative lengths, ages or speeds.
- Writing √D when D is negative as a real answer.

> **🧠 Mnemonic — Quadratic formula (chant)**
> **"Minus b, plus or minus root b-squared minus four a c, all over two a"**
> *Why it sticks:* sing it to the tune of "Pop Goes the Weasel".

> **🧠 Mnemonic — Discriminant**
> **PTN — "Pair, Twin, Nil"**
> P — D Positive: Pair of distinct real roots
> T — D zero: Twin (equal) roots
> N — D Negative: Nil real roots
> *Why it sticks:* the letters P-T-N match the sign order + / 0 / −.

### 2.4 Arithmetic Progressions

**Definition.** An **arithmetic progression (AP)** is a list of numbers in which each term after the first is obtained by adding a fixed number d (the **common difference**) to the previous term.

**Key facts**
1. d = a₂ − a₁ = a₃ − a₂ = …
2. d > 0 increasing; d < 0 decreasing; d = 0 constant.
3. Three terms in AP: a − d, a, a + d. Four terms: a − 3d, a − d, a + d, a + 3d.
4. If a, b, c are in AP then 2b = a + c.

**Rules / formulas**
- **nth term: aₙ = a + (n − 1)d**
- **Sum of n terms: Sₙ = (n/2)[2a + (n − 1)d] = (n/2)(a + l)**, l the last term.
- aₙ = Sₙ − Sₙ₋₁.
- Sum of first n natural numbers = n(n + 1)/2.

**Worked example 1.** Find the 10th term of 2, 7, 12, …: a = 2, d = 5, a₁₀ = 2 + 9 × 5 = 47.

**Worked example 2.** How many terms of 24, 21, 18, … give sum 78? a = 24, d = −3. 78 = (n/2)[48 − 3(n − 1)] → 156 = n(51 − 3n) → 3n² − 51n + 156 = 0 → n² − 17n + 52 = 0 → (n − 4)(n − 13) = 0. n = 4 or 13; both valid because terms after the 9th are zero/negative and cancel (13th term = 24 − 36 = −12).

**Worked example 3.** Sum of first 20 terms of 1, 4, 7, …: S = 10[2 + 19 × 3] = 10 × 59 = 590.

**Common errors**
- Using n instead of (n − 1) in aₙ.
- Wrong sign of d in decreasing APs.
- Discarding a valid second value of n without checking (as in example 2).

> **🧠 Mnemonic — AP formulas**
> **"A plus N-minus-one Ds"** (aₙ = a + (n−1)d)
> **"Half N times first-plus-last"** (Sₙ = n/2 (a + l))
> *Why it sticks:* the nth term is the first term plus (n−1) jumps — the first term needs no jump.

---

## Unit III — Coordinate Geometry (5 marks)

### 3.1 Coordinate Geometry

**Definition.** The position of a point in a plane is given by its **Cartesian coordinates** (x, y) relative to perpendicular axes. The distance of (x, y) from the y-axis is the abscissa x; from the x-axis the ordinate y.

**Key facts**
1. Origin O = (0, 0). Points on the x-axis have y = 0; on the y-axis x = 0.
2. Quadrants I (+,+), II (−,+), III (−,−), IV (+,−).

**Rules / formulas**
- **Distance formula:** d = √[(x₂ − x₁)² + (y₂ − y₁)²]. Distance from origin = √(x² + y²).
- **Section formula (internal, ratio m₁ : m₂):** P = ((m₁x₂ + m₂x₁)/(m₁ + m₂), (m₁y₂ + m₂y₁)/(m₁ + m₂)).
- **Midpoint:** ((x₁ + x₂)/2, (y₁ + y₂)/2).
- Area of triangle = ½|x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|; collinear if this is 0.

> ⚠️ Unverified — The area-of-a-triangle formula was removed from the rationalised CBSE Class 10 syllabus; whether UPMSP retains it is not confirmed. It is given here for completeness.

**Worked example 1.** Distance between (2, 3) and (4, 1): √(4 + 4) = 2√2.

**Worked example 2.** Find the point dividing A(4, −3) and B(8, 5) in ratio 3 : 1. x = (3 × 8 + 1 × 4)/4 = 7; y = (3 × 5 + 1 × (−3))/4 = 3. Point (7, 3).

**Worked example 3.** Show (1, 7), (4, 2), (−1, −1), (−4, 4) form a square. Sides: √(9 + 25) = √34 each (check all four); diagonals: (1,7)–(−1,−1): √(4 + 64) = √68 and (4,2)–(−4,4): √(64 + 4) = √68. Equal sides and equal diagonals → square.

**Common errors**
- Mixing the pairing in the section formula (m₁ goes with x₂, not x₁).
- Dropping the square or square-root in the distance formula.
- Sign errors with negative coordinates.

> **🧠 Mnemonic — Section formula**
> **"Cross and Add"**
> Multiply each ratio part by the *opposite* point's coordinate (m₁ with x₂, m₂ with x₁), add, divide by (m₁ + m₂).
> *Why it sticks:* picture an X drawn across the line AB.

> **🧠 Mnemonic — Quadrant signs**
> **"All Students Take Chai"** (ASTC mirrors quadrants I–IV)
> I: All +; II: x −, y +; III: both −; IV: x +, y −
> *Why it sticks:* go anticlockwise from the top right.

---

## Unit IV — Geometry (12 marks)

### 4.1 Triangles

**Definition.** Two polygons are **similar** if their corresponding angles are equal and corresponding sides are in the same ratio.

**Key facts**
1. **Basic Proportionality (Thales) Theorem:** a line parallel to one side of a triangle, meeting the other two sides at distinct points, divides them in the same ratio. Converse also true.
2. **Criteria for similarity:** AAA (equivalently AA), SSS (sides proportional), SAS (one angle equal, including sides proportional).
3. **Area theorem:** ratio of areas of similar triangles = square of the ratio of corresponding sides.
4. **Pythagoras theorem:** in a right triangle, (hypotenuse)² = sum of squares of the other two sides; the converse also holds.
5. In a right triangle, the perpendicular from the right angle to the hypotenuse creates two triangles similar to the whole and to each other.

**Worked example 1.** In △ABC, DE ∥ BC, AD = 2 cm, DB = 3 cm, AE = 4 cm. Then AD/DB = AE/EC → 2/3 = 4/EC → EC = 6 cm.

**Worked example 2.** Two similar triangles have areas 64 cm² and 121 cm². The ratio of corresponding sides = √64 : √121 = 8 : 11.

**Worked example 3.** A ladder 10 m long reaches a window 8 m high; foot of ladder: √(100 − 64) = 6 m from the wall.

**Common errors**
- Applying the area ratio as the side ratio (forgetting the square).
- Matching vertices in the wrong order when writing similarity (△ABC ~ △PQR means A↔P, B↔Q, C↔R).
- Using "SSA" as a similarity criterion.

> **🧠 Mnemonic — Similarity criteria**
> **AA, SSS, SAS — "A SAS-y Triangle"**
> AA (AAA): angles equal; SSS: three side ratios equal; SAS: one angle plus two proportional sides.
> *Why it sticks:* three short codes; note SSA is absent.

> **🧠 Mnemonic — Pythagorean triples**
> **3-4-5, 5-12-13, 8-15-17, 7-24-25**
> "Three-four-five, five-twelve-thirteen, eight-fifteen-seventeen, seven-twenty-four-twenty-five"
> *Why it sticks:* the hypotenuse is always one more than a perpendicular for the odd-start triples (5-12-13, 7-24-25) — a quick pattern check.

### 4.2 Circles

**Definition.** A **tangent** to a circle is a line that touches it at exactly one point (the point of contact); a **secant** meets it at two points.

**Key facts**
1. Tangent at any point is **perpendicular to the radius** through the point of contact.
2. From an external point exactly **two tangents** can be drawn; their lengths are **equal**.
3. A circle has infinitely many tangents (one at each point); there is none through an interior point.
4. The centre lies on the bisector of the angle between two tangents from an external point.

**Rules.** If OP is the distance of the external point P from centre O, radius r, tangent length PT = √(OP² − r²).

**Worked example 1.** Tangent from a point 5 cm from the centre of a circle of radius 3 cm: √(25 − 9) = 4 cm.

**Worked example 2.** Prove the tangents from external point P are equal: OA ⊥ PA and OB ⊥ PB, OA = OB (radii), OP common; RHS congruence gives PA = PB.

**Worked example 3.** Two tangents from P make ∠APB = 80°; then ∠AOB = 180° − 80° = 100° (quadrilateral OAPB with two right angles).

**Common errors**
- Forgetting that the radius–tangent angle is 90°.
- Assuming a tangent can be drawn from an interior point.

> **🧠 Mnemonic — Tangent facts**
> **"PEP — Perpendicular, Equal, Pair"**
> P — tangent ⟂ radius at contact point
> E — the two tangent lengths are Equal
> P — exactly a Pair from an external point
> *Why it sticks:* a "pep talk" about tangents.

### 4.3 Constructions

**Definition.** Geometric construction with ruler and compass only: dividing a line segment in a given ratio, constructing a triangle similar to a given triangle for a scale factor, and tangents to a circle.

**Key facts**
1. **Dividing a segment AB in ratio m : n:** draw a ray AX at an acute angle, mark m + n equal arcs on it, join the last point to B, and draw a parallel through the m-th point.
2. **Similar triangle with scale factor m/n:** use the above division on the base, then draw a parallel to the other side.
3. **Tangents from an external point P:** join OP, bisect it at M, draw a circle with centre M and radius MO cutting the original circle at T₁, T₂; PT₁, PT₂ are the tangents (∠OTP = 90°, angle in a semicircle).

> ⚠️ Unverified — Constructions was removed from the rationalised CBSE Class 10 syllabus (2023–24). Whether UPMSP retains it, or evaluates it only in the practical/project component, is not confirmed.

**Worked example.** To construct a point dividing AB = 7.6 cm in ratio 5 : 8: draw ray AX, mark 13 equal arcs A₁…A₁₃, join A₁₃B, draw A₅C ∥ A₁₃B meeting AB at C. Then AC : CB = 5 : 8 (AC = 2.9 cm, CB = 4.7 cm approx.).

**Common errors**
- Marking m and n arcs on separate rays rather than m + n on one.
- Joining the wrong point to B.

> **🧠 Mnemonic — Tangent construction steps**
> **"Join, Bisect, Circle, Join"**
> J — Join O to external point P
> B — Bisect OP at M
> C — Circle centre M, radius MO, cuts the circle at T₁, T₂
> J — Join P to T₁ and T₂
> *Why it sticks:* the angle in a semicircle supplies the 90°.

---

## Unit V — Trigonometry (10 marks)

### 5.1 Introduction to Trigonometry

**Definition.** For an acute angle θ in a right triangle: sin θ = opposite/hypotenuse, cos θ = adjacent/hypotenuse, tan θ = opposite/adjacent, and their reciprocals cosec θ = 1/sin θ, sec θ = 1/cos θ, cot θ = 1/tan θ.

**Key facts**
1. tan θ = sin θ / cos θ; cot θ = cos θ / sin θ.
2. Values for standard angles:

| θ | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | ½ | 1/√2 | √3/2 | 1 |
| cos | 1 | √3/2 | 1/√2 | ½ | 0 |
| tan | 0 | 1/√3 | 1 | √3 | not defined |

3. 0 ≤ sin θ, cos θ ≤ 1; sec and cosec are ≥ 1.

**Worked example.** If tan A = 4/3, find sin A and cos A. Hypotenuse = 5, so sin A = 4/5, cos A = 3/5.

**Common errors**
- Treating sin A as a product "sin × A".
- Writing tan 90° = 0 or ∞ (it is *not defined*).

> **🧠 Mnemonic — Ratios**
> **SOH-CAH-TOA**
> Sin = Opposite/Hypotenuse; Cos = Adjacent/Hypotenuse; Tan = Opposite/Adjacent
> *Why it sticks:* a standard chant; reciprocals are cosec, sec, cot (flip them).

> **🧠 Mnemonic — Table of sin values**
> **0, 1, 2, 3, 4 under root over 2**
> sin 0°, 30°, 45°, 60°, 90° = √0/2, √1/2, √2/2, √3/2, √4/2; cos is the same list backwards.
> *Why it sticks:* counting 0 to 4 under a root sign.

### 5.2 Trigonometric Ratios of Complementary Angles and Identities

**Key facts**
1. **Complementary angles:** sin(90° − θ) = cos θ; cos(90° − θ) = sin θ; tan(90° − θ) = cot θ; cot(90° − θ) = tan θ; sec(90° − θ) = cosec θ; cosec(90° − θ) = sec θ.
2. **Identities:** sin²θ + cos²θ = 1; 1 + tan²θ = sec²θ; 1 + cot²θ = cosec²θ.

**Rules.** To prove an identity, work on the more complicated side; convert everything to sin and cos.

**Worked example 1.** Evaluate sin 25° / cos 65°: cos 65° = sin 25°, so the value is 1.

**Worked example 2.** Prove (1 + tan²A)(1 − sin A)(1 + sin A) = 1. LHS = sec²A × (1 − sin²A) = sec²A cos²A = 1 ✓.

**Worked example 3.** If sin θ = 3/5 find sec θ + tan θ. cos θ = 4/5; sec θ = 5/4; tan θ = 3/4; sum = 2.

**Common errors**
- Writing sin²θ + cos²θ = 0.
- Mixing the identity for tan with the one for cot (1 + cot² = cosec², not sec²).

> **🧠 Mnemonic — Co-functions**
> **"Co swaps at 90°"**
> sin ↔ cos, tan ↔ cot, sec ↔ cosec when the angle is replaced by 90° − θ.
> *Why it sticks:* "co-" in cosine, cotangent, cosecant means "of the complement".

> **🧠 Mnemonic — Three identities**
> **"One-plus pairs"**
> sin² + cos² = 1; 1 + tan² = sec²; 1 + cot² = cosec²
> *Why it sticks:* the "1 +" appears with tan–sec and cot–cosec; tan goes with sec, the "co-" pair stays together.

### 5.3 Some Applications of Trigonometry (Heights and Distances)

**Definition.** The **line of sight** is the line from the observer's eye to the object. The **angle of elevation** is the angle between the line of sight and the horizontal when the object is above the horizontal; the **angle of depression** when below.

**Key facts**
1. Angle of elevation from the ground to a point equals the angle of depression from that point to the ground (alternate angles).
2. Draw a clear figure, mark the right triangle, pick the ratio that links the known and unknown sides.
3. √3 ≈ 1.732, √2 ≈ 1.414 are used when stated.

**Worked example 1.** A tower casts a shadow 20 m long when the sun's elevation is 60°. Height = 20 tan 60° = 20√3 ≈ 34.64 m.

**Worked example 2.** From a point 30 m from the foot of a tower the angle of elevation of the top is 30°. Height = 30 × (1/√3) = 10√3 m.

**Worked example 3.** From the top of a 75 m lighthouse the angles of depression of two ships are 30° and 45° on the same side. Distances from the foot: 75 cot 45° = 75 m and 75 cot 30° = 75√3 m. Distance between ships = 75(√3 − 1) ≈ 54.9 m.

**Common errors**
- Measuring the angle from the vertical rather than the horizontal.
- Forgetting to add the observer's eye height.

> **🧠 Mnemonic — Elevation vs depression**
> **"Elevation Eyes Up; Depression Down-Dip"**
> Elevation: eyes look UP above the horizontal. Depression: eyes look DOWN below the horizontal.
> *Why it sticks:* both angles are measured from the horizontal line, never from the vertical.

---

## Unit VI — Mensuration (10 marks)

### 6.1 Areas Related to Circles

**Definition.** A **sector** is the region bounded by two radii and the arc between them; a **segment** is the region bounded by a chord and an arc.

**Rules / formulas**
- Circumference = 2πr; Area = πr².
- Length of arc of sector with angle θ (degrees) = (θ/360) × 2πr.
- Area of sector = (θ/360) × πr².
- Area of segment = area of sector − area of the triangle formed by the two radii and chord.
- Area of ring = π(R² − r²).

**Worked example 1.** Sector of radius 4 cm, angle 30° (π = 22/7): area = (30/360) × (22/7) × 16 = (1/12) × 352/7 = 88/21 ≈ 4.19 cm².

**Worked example 2.** Minute hand of length 14 cm sweeps in 5 minutes an angle of 30°; area swept = (1/12) × (22/7) × 196 = 51.33 cm² (approx.).

**Worked example 3.** A wheel of radius 35 cm covers a distance of 220 m: number of revolutions = 22000 / (2 × (22/7) × 35) = 22000/220 = 100.

**Common errors**
- Using θ in radians with the degree formula.
- Forgetting to subtract the triangle for a segment.
- Using π = 3.14 when the question says 22/7.

> **🧠 Mnemonic — Sector formulas**
> **"Fraction of the circle: θ over 360"**
> Take θ/360 of the whole circumference (arc) or whole area (sector).
> *Why it sticks:* a sector is just a slice — a fraction of the pizza.

### 6.2 Surface Areas and Volumes

**Definition.** The **curved surface area (CSA)** is the area of the curved faces only; the **total surface area (TSA)** includes the bases. **Volume** is the space enclosed.

**Rules / formulas**

| Solid | CSA | TSA | Volume |
|---|---|---|---|
| Cuboid (l, b, h) | 2h(l + b) | 2(lb + bh + hl) | lbh |
| Cube (a) | 4a² | 6a² | a³ |
| Cylinder (r, h) | 2πrh | 2πr(r + h) | πr²h |
| Cone (r, h, l) | πrl | πr(l + r) | ⅓πr²h |
| Sphere (r) | — | 4πr² | ⁴⁄₃πr³ |
| Hemisphere (r) | 2πr² | 3πr² | ⅔πr³ |

- Cone slant height **l = √(r² + h²)**.
- **Frustum** of a cone (radii r₁ > r₂, height h, slant l): volume = (πh/3)(r₁² + r₁r₂ + r₂²); l = √(h² + (r₁ − r₂)²); CSA = πl(r₁ + r₂); TSA = πl(r₁ + r₂) + π(r₁² + r₂²).
- **Conversion of solids:** when one solid is melted and recast, the *volume* stays constant.

**Worked example 1.** A solid is a cone surmounted on a hemisphere, both of radius 3.5 cm, cone height 8 cm. Combined volume = ⅓πr²h + ⅔πr³ = ⅓(22/7)(12.25)(8) + ⅔(22/7)(42.875) = 102.67 + 89.83 = 192.5 cm³.

**Worked example 2.** A metallic sphere of radius 4.2 cm is melted and recast into a cylinder of radius 6 cm. Height: ⁴⁄₃π(4.2)³ = π(6)² h → h = (4/3)(74.088)/36 = 2.744 cm.

**Worked example 3.** A bucket in the form of a frustum: h = 24 cm, r₁ = 15 cm, r₂ = 5 cm. Volume = (π × 24/3)(225 + 75 + 25) = 8π × 325 = 2600π ≈ 8171.4 cm³ (taking π = 22/7).

**Common errors**
- Using height instead of slant height in the CSA of a cone.
- Adding the bases when only the CSA is asked, or missing a base in TSA.
- Mixing units (cm with m).
- In combined solids, counting the hidden joint faces.

> **🧠 Mnemonic — Cone vs cylinder**
> **"Cone = one-third Cylinder"**
> Volume of a cone is ⅓ of the cylinder with the same r and h; three cones fill one cylinder.
> *Why it sticks:* pouring three cone-fuls into a cylinder.

> **🧠 Mnemonic — Sphere and hemisphere**
> **"4-3-2"**
> Sphere: 4πr² (area), ⁴⁄₃πr³ (volume). Hemisphere: 2πr² (curved), 3πr² (total), ⅔πr³ (volume).
> *Why it sticks:* hemisphere = half the sphere for curved area (4→2) and volume (⁴⁄₃→⅔); the total adds the flat circle πr² (2 + 1 = 3).

---

## Unit VII — Statistics and Probability (10 marks)

### 7.1 Statistics

**Definition.** The **mean** of grouped data is the sum of (frequency × class mark) divided by total frequency. The **mode** is the most frequent value; the **median** is the middle value.

**Rules / formulas**
- Class mark xᵢ = (upper limit + lower limit)/2.
- **Direct method:** x̄ = Σfᵢxᵢ / Σfᵢ.
- **Assumed mean:** x̄ = a + Σfᵢdᵢ / Σfᵢ, dᵢ = xᵢ − a.
- **Step-deviation:** x̄ = a + h × Σfᵢuᵢ / Σfᵢ, uᵢ = (xᵢ − a)/h.
- **Modal class** = class of highest frequency: **Mode = l + [(f₁ − f₀)/(2f₁ − f₀ − f₂)] × h** (l lower limit of modal class, f₁ its frequency, f₀ preceding, f₂ succeeding, h class size).
- **Median = l + [(n/2 − cf)/f] × h** (l lower limit of median class, cf cumulative frequency before it, f its frequency).
- **Empirical relation:** 3 Median = Mode + 2 Mean.
- **Cumulative frequency curve (ogive):** "less than" and "more than" types; their intersection gives the median.

**Worked example 1 (mean).** Classes 0–10, 10–20, 20–30 with f = 5, 8, 7: class marks 5, 15, 25; Σfx = 25 + 120 + 175 = 320; Σf = 20; mean = 16.

**Worked example 2 (median).** Classes 0–10, 10–20, 20–30, 30–40 with f = 5, 8, 12, 5 (n = 30). n/2 = 15; cf up to 10–20 is 13, so median class is 20–30. Median = 20 + (15 − 13)/12 × 10 = 21.67.

**Worked example 3 (mode).** Using the same data: modal class 20–30, f₁ = 12, f₀ = 8, f₂ = 5, h = 10. Mode = 20 + (12 − 8)/(24 − 8 − 5) × 10 = 20 + 40/11 = 23.64.

**Common errors**
- Using class boundaries not class marks in the mean.
- Forgetting that the median class is found from n/2 against cumulative frequency, not from the highest frequency.
- Failing to make classes continuous before the median/ogive.

> ⚠️ Unverified — The rationalised CBSE syllabus dropped "mode, median, ogives" from some presentations (retaining mean, median, mode of grouped data). UPMSP's retained set within Statistics is not stated at chapter level.

> **🧠 Mnemonic — Central tendency**
> **"Mean = Mathematical average; Median = Middle; Mode = Most"**
> *Why it sticks:* all three start with M; the second word tells the job.

> **🧠 Mnemonic — Mean methods**
> **"DAS — Direct, Assumed, Step"**
> Direct: Σfx/Σf; Assumed mean: a + Σfd/Σf; Step-deviation: a + hΣfu/Σf
> *Why it sticks:* each method just makes the numbers smaller to reduce arithmetic.

### 7.2 Probability

**Definition.** **Theoretical probability** of an event E = (number of outcomes favourable to E)/(total number of equally likely outcomes). P(E) = favourable / total.

**Key facts**
1. 0 ≤ P(E) ≤ 1; P(sure event) = 1; P(impossible event) = 0.
2. **P(E) + P(not E) = 1**, i.e. P(Ē) = 1 − P(E).
3. Sum of probabilities of all elementary events of an experiment = 1.
4. Sample spaces: coin {H, T}; die {1…6}; two coins 4 outcomes; two dice 36 outcomes; a deck has 52 cards (4 suits × 13; 26 red, 26 black; 12 face cards; 4 aces).

**Worked example 1.** One die: P(prime) = 3/6 = ½ (2, 3, 5).

**Worked example 2.** Two dice: P(sum 8) = 5/36 [(2,6), (3,5), (4,4), (5,3), (6,2)].

**Worked example 3.** A card from a well-shuffled pack: P(king of red colour) = 2/52 = 1/26; P(not an ace) = 1 − 4/52 = 12/13.

**Common errors**
- Counting (2,6) and (6,2) as the same outcome on two dice.
- Giving probability greater than 1 or as a negative number.
- Treating outcomes that are not equally likely as equally likely.

> **🧠 Mnemonic — Probability**
> **"FAT — Favourable And Total"**
> P = Favourable ÷ Total
> *Why it sticks:* favourable goes on top, and the answer never exceeds 1.

> **🧠 Mnemonic — Pack of 52**
> **"4 × 13 = 52; 12 faces; 26 red"**
> 4 suits (♠ ♣ red ♥ ♦) of 13 cards; 3 face cards (J, Q, K) per suit → 12; two red suits → 26 red.
> *Why it sticks:* 52 weeks, 52 cards.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | HCF vs LCM powers | HS-LG | H — HCF takes common primes only; S — with the Smallest power; L — LCM takes all primes; G — with the Greatest power |
| 2 | Proving irrationality by contradiction | ACES | A — Assume √p = a/b is rational; C — Coprime a and b (lowest terms); E — Equate by squaring: a² = p·b²; S — Spot the contradiction (p divides both) |
| 3 | Terminating decimals | Two-Five = Ten | The denominator may contain only 2s and 5s — the prime factors of 10 — for the decimal to stop. |
| 4 | Sum and product of zeros (quadratic) | "Minus-Bee over A; See over A" | Sum = −b/a; Product = c/a |
| 5 | Cubic relations: signs alternate | − + − | Σα = −b/a, Σαβ = +c/a, αβγ = −d/a |
| 6 | Consistency of linear pair | "Different → One; All equal → Many; Two equal → None" | a₁/a₂ ≠ b₁/b₂ → One solution; all three ratios equal → Many (coincident); only the first two equal → None (parallel) |
| 7 | Quadratic formula (chant) | "Minus b, plus or minus root b-squared minus four a c, all over two a" |  |
| 8 | Discriminant | PTN — "Pair, Twin, Nil" | P — D Positive: Pair of distinct real roots; T — D zero: Twin (equal) roots; N — D Negative: Nil real roots |
| 9 | AP formulas | "A plus N-minus-one Ds"** (aₙ = a + (n−1)d) | **"Half N times first-plus-last"** (Sₙ = n/2 (a + l)) |
| 10 | Section formula | "Cross and Add" | Multiply each ratio part by the *opposite* point's coordinate (m₁ with x₂, m₂ with x₁), add, divide by (m₁ + m₂). |
| 11 | Quadrant signs | "All Students Take Chai"** (ASTC mirrors quadrants I–IV) | I: All +; II: x −, y +; III: both −; IV: x +, y − |
| 12 | Similarity criteria | AA, SSS, SAS — "A SAS-y Triangle" | AA (AAA): angles equal; SSS: three side ratios equal; SAS: one angle plus two proportional sides. |
| 13 | Pythagorean triples | 3-4-5, 5-12-13, 8-15-17, 7-24-25 | "Three-four-five, five-twelve-thirteen, eight-fifteen-seventeen, seven-twenty-four-twenty-five" |
| 14 | Tangent facts | "PEP — Perpendicular, Equal, Pair" | P — tangent ⟂ radius at contact point; E — the two tangent lengths are Equal; P — exactly a Pair from an external point |
| 15 | Tangent construction steps | "Join, Bisect, Circle, Join" | J — Join O to external point P; B — Bisect OP at M; C — Circle centre M, radius MO, cuts the circle at T₁, T₂; J — Join P to T₁ and T₂ |
| 16 | Ratios | SOH-CAH-TOA | Sin = Opposite/Hypotenuse; Cos = Adjacent/Hypotenuse; Tan = Opposite/Adjacent |
| 17 | Table of sin values | 0, 1, 2, 3, 4 under root over 2 | sin 0°, 30°, 45°, 60°, 90° = √0/2, √1/2, √2/2, √3/2, √4/2; cos is the same list backwards. |
| 18 | Co-functions | "Co swaps at 90°" | sin ↔ cos, tan ↔ cot, sec ↔ cosec when the angle is replaced by 90° − θ. |
| 19 | Three identities | "One-plus pairs" | sin² + cos² = 1; 1 + tan² = sec²; 1 + cot² = cosec² |
| 20 | Elevation vs depression | "Elevation Eyes Up; Depression Down-Dip" | Elevation: eyes look UP above the horizontal. Depression: eyes look DOWN below the horizontal. |
| 21 | Sector formulas | "Fraction of the circle: θ over 360" | Take θ/360 of the whole circumference (arc) or whole area (sector). |
| 22 | Cone vs cylinder | "Cone = one-third Cylinder" | Volume of a cone is ⅓ of the cylinder with the same r and h; three cones fill one cylinder. |
| 23 | Sphere and hemisphere | "4-3-2" | Sphere: 4πr² (area), ⁴⁄₃πr³ (volume). Hemisphere: 2πr² (curved), 3πr² (total), ⅔πr³ (volume). |
| 24 | Central tendency | "Mean = Mathematical average; Median = Middle; Mode = Most" |  |
| 25 | Mean methods | "DAS — Direct, Assumed, Step" | Direct: Σfx/Σf; Assumed mean: a + Σfd/Σf; Step-deviation: a + hΣfu/Σf |
| 26 | Probability | "FAT — Favourable And Total" | P = Favourable ÷ Total |
| 27 | Pack of 52 | "4 × 13 = 52; 12 faces; 26 red" | 4 suits (♠ ♣ red ♥ ♦) of 13 cards; 3 face cards (J, Q, K) per suit → 12; two red suits → 26 red. |

---

## Sources
- NCERT Mathematics, Class 10 (textbook prescribed in §3.1 of the parent syllabus).
- Parent syllabus: `../UP_Class-10.md` §3.1 (UPMSP, session 2026-27).
- Chapter-to-unit mapping is the author's natural grouping — see the Unverified note at the top.
