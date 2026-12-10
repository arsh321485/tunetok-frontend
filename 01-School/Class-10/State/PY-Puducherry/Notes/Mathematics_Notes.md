---
notes_for: school|PY|Class-10
board: Directorate of School Education, Puducherry (CBSE Secondary stream)
level: Class 10 (Secondary / Board)
subject: Mathematics (Standard 041 / Basic 241)
textbook: Mathematics — Textbook for Class X (NCERT, rationalised edition)
session: 2026-27
units_covered: 7
mnemonic_count: 23
last_written: 2026-10-08
---

# Puducherry Class 10 — Mathematics: Complete Study Notes

*Based on the syllabus in `../PY_Class-10.md` §3.1 · Textbook: **Mathematics — Textbook for Class X**, NCERT (rationalised edition, last legacy cohort)*

## How to use these notes

Every unit and named sub-topic in §3.1 of the parent syllabus is a heading, in syllabus order. Each section gives a definition, key facts, rules, a worked example, common errors and (where something must be memorised) a mnemonic. All mnemonics are collected in the Master List at the end. The board paper is 80 marks; Standard and Basic share this syllabus.

> ⚠️ Unverified — The syllabus lists topics, not page numbers. These notes teach the standard NCERT Class 10 mathematics behind each listed sub-topic; check chapter order and notation against your copy of the textbook.

---

## Unit I — Number Systems (6 marks)

### 1.1 Real numbers

**Definition.** **Real numbers** are the union of rational numbers (p/q, q ≠ 0, p and q integers) and irrational numbers (non-terminating, non-repeating decimals). Every point on the number line is a real number.

**Key facts**
1. N ⊂ W ⊂ Z ⊂ Q ⊂ R; irrationals are R minus Q.
2. HCF × LCM = product of the two numbers (two numbers only).
3. HCF = product of smallest powers of common primes; LCM = product of greatest powers of all primes present.

**Rules.** HCF(a, b) × LCM(a, b) = a × b.

**Worked example.** HCF and LCM of 12 and 18. 12 = 2² × 3, 18 = 2 × 3². HCF = 2 × 3 = 6; LCM = 2² × 3² = 36. Check: 6 × 36 = 216 = 12 × 18.

**Common errors**
- Using the product rule for three numbers.
- Taking the largest power for HCF.

> **🧠 Mnemonic — HCF vs LCM from prime powers**
> **"HCF: Common-Small; LCM: All-Big"**
> H — HCF takes only common primes
> C — with the smallest power
> L — LCM takes all primes
> M — with the greatest power
> *Why it sticks:* HCF is the small, shared piece; LCM is the big, everything-included piece.

### 1.2 Euclid's division lemma

**Definition.** **Euclid's division lemma:** for positive integers a and b there exist unique integers q and r such that a = bq + r, 0 ≤ r < b.

**Key facts**
1. Repeated application (Euclid's algorithm) gives HCF(a, b): replace (a, b) by (b, r) until r = 0; the last divisor is the HCF.
2. Every positive odd integer is 2q + 1; every positive integer is 3q, 3q + 1 or 3q + 2 (and so on for other divisors).
3. A lemma is a proven statement used to prove another.

**Worked example.** HCF of 455 and 42. 455 = 42 × 10 + 35; 42 = 35 × 1 + 7; 35 = 7 × 5 + 0. HCF = 7.

**Common errors**
- Allowing remainder r ≥ b.
- Dividing the smaller number by the larger at the first step (the larger must be the dividend).

> **🧠 Mnemonic — Lemma form**
> **"Dividend = Divisor × Quotient + Remainder"**
> a — dividend (the bigger number)
> b — divisor
> q — quotient
> r — remainder, always smaller than b
> *Why it sticks:* it is just long division written as an equation.

### 1.3 Fundamental theorem of arithmetic

**Definition.** Every composite number can be expressed as a product of primes, and this factorisation is **unique** apart from the order of the factors.

**Key facts**
1. Used to compute HCF/LCM and to decide whether the decimal expansion of a rational terminates.
2. If a number n ends in the digit 0, its factorisation contains both 2 and 5; n = 4ⁿ cannot end in 0 since 5 is absent.
3. 1 is neither prime nor composite.

**Worked example.** Does 6ⁿ ever end in 0? 6ⁿ = 2ⁿ × 3ⁿ; it has no factor 5, so it never ends in 0.

**Common errors**
- Treating 1 as prime.
- Forgetting that uniqueness holds only up to order.

> **🧠 Mnemonic — Ending in zero**
> **"Zero needs Two and Five"**
> 2 — a factor of 2 is needed
> 5 — a factor of 5 is needed
> *Why it sticks:* 2 × 5 = 10; no 10, no trailing zero.

### 1.4 Irrationality proofs

**Definition.** An **irrational number** cannot be written as p/q with integers p, q (q ≠ 0). Proofs here use **contradiction**.

**Key facts**
1. Theorem: if a prime p divides a², then p divides a.
2. Standard proofs: √2, √3, √5 and any √p (p prime) are irrational.
3. Sum, difference, product or quotient of a non-zero rational and an irrational is irrational (e.g. 3 + 2√5).
4. Sum of two irrationals can be rational (√2 + (−√2) = 0).

**Rules (proof skeleton for √2).** Assume √2 = p/q in lowest terms (p, q co-prime). Then 2q² = p², so 2 divides p; write p = 2m. Then q² = 2m², so 2 divides q. So 2 divides both, contradicting co-primality. Hence √2 is irrational.

**Worked example.** Show 3 + 2√5 is irrational. Suppose it equals a rational r. Then √5 = (r − 3)/2, which is rational, contradicting the irrationality of √5.

**Common errors**
- Not stating that p/q is in lowest terms.
- Claiming √4 or √9 are irrational (they are 2 and 3).

> **🧠 Mnemonic — Contradiction proof steps**
> **"A-S-C-C: Assume, Square, Conclude-common, Contradict"**
> A — Assume √p = a/b in lowest terms
> S — Square: pb² = a²
> C — a and b share the factor p
> C — Contradiction with co-prime
> *Why it sticks:* ASCC is the same four beats every time.

### 1.5 Decimal expansions

**Definition.** Rational numbers have decimal expansions that are either **terminating** or **non-terminating repeating**; irrationals are non-terminating non-repeating.

**Key facts**
1. Let x = p/q in lowest terms. x terminates if and only if q = 2ᵐ5ⁿ (m, n ≥ 0).
2. If q has any other prime factor, the expansion is non-terminating repeating.
3. Number of decimal places after terminating = max(m, n) after writing q as 2ᵐ5ⁿ.

**Worked example.** 13/3125: 3125 = 5⁵, so it terminates; 5 decimal places: 13/5⁵ = 13 × 2⁵/10⁵ = 416/10⁵ = 0.00416.
Check 7/30: 30 = 2 × 3 × 5 contains 3, so it does not terminate.

**Common errors**
- Testing the denominator before reducing the fraction to lowest terms.
- Believing every long decimal is irrational.

> **🧠 Mnemonic — Terminating test**
> **"Only 2 and 5 in the basement"**
> 2 — allowed prime factor of denominator
> 5 — allowed prime factor of denominator
> *Why it sticks:* only the factors of 10 let a fraction land exactly on a decimal.

---

## Unit II — Algebra (20 marks)

### 2.1 Polynomials — zeroes and coefficients

**Definition.** A **polynomial** p(x) is an algebraic expression with whole-number powers of x. A **zero** of p(x) is a value k with p(k) = 0; geometrically, where the graph of y = p(x) meets the x-axis.

**Key facts**
1. Degree 1 = linear, 2 = quadratic, 3 = cubic. A polynomial of degree n has at most n zeroes.
2. A quadratic graph is a parabola (opens up if a > 0, down if a < 0).

**Rules.** For ax² + bx + c with zeroes α, β: α + β = −b/a; αβ = c/a. Quadratic with given sum S and product P: x² − Sx + P. For cubic ax³ + bx² + cx + d: α + β + γ = −b/a; αβ + βγ + γα = c/a; αβγ = −d/a. Division algorithm: p(x) = g(x)·q(x) + r(x), deg r < deg g.

**Worked example.** Zeroes of x² − 5x + 6: (x − 2)(x − 3), zeroes 2 and 3. Sum 5 = −(−5)/1; product 6 = 6/1.

**Common errors**
- Writing sum = b/a (sign lost).
- Counting number of zeroes as the number of x-intercepts when the graph just touches (touching gives one repeated zero).

> **🧠 Mnemonic — Sum and product of zeroes**
> **"Minus-b over a is the sum; c over a is the product"**
> S — sum of zeroes = −b/a
> P — product of zeroes = c/a
> *Why it sticks:* "b" comes with a minus, "c" comes plain; a is always underneath.

### 2.2 Pair of linear equations in two variables (graphical, substitution, elimination)

**Definition.** A **pair of linear equations** a₁x + b₁y + c₁ = 0, a₂x + b₂y + c₂ = 0 are solved together for (x, y).

**Key facts**
1. a₁/a₂ ≠ b₁/b₂: unique solution; lines intersect; **consistent**.
2. a₁/a₂ = b₁/b₂ = c₁/c₂: infinitely many solutions; coincident lines; consistent (dependent).
3. a₁/a₂ = b₁/b₂ ≠ c₁/c₂: no solution; parallel lines; **inconsistent**.
4. Methods: **graphical** (plot both, read intersection); **substitution** (express one variable, plug into the other); **elimination** (equalise coefficients, add or subtract).

**Worked example.** Solve x + y = 5, x − y = 1 by elimination. Add: 2x = 6, x = 3. Then y = 2. Check: 3 + 2 = 5; 3 − 2 = 1.

**Common errors**
- Sign error when subtracting equations.
- Reading "no solution" when the lines coincide.

> **🧠 Mnemonic — Consistency test by ratios**
> **"Same-Same-Same coincide; Same-Same-Diff parallel; Diff cross"**
> Diff a/b — one point (intersecting)
> Same-Same-Same — a, b, c ratios equal: coincident
> Same-Same-Diff — a, b equal, c differs: parallel
> *Why it sticks:* c is the last to be tested; if it also matches the lines are the same line.

### 2.3 Quadratic equations — roots, discriminant, nature of roots

**Definition.** A **quadratic equation** is ax² + bx + c = 0 with a ≠ 0. Its **roots** are the values of x satisfying it. The **discriminant** is D = b² − 4ac.

**Key facts**
1. D > 0: two distinct real roots. D = 0: two equal real roots. D < 0: no real roots.
2. Methods: factorisation, completing the square, quadratic formula.

**Rules.** x = [−b ± √(b² − 4ac)] / 2a. Equal roots: x = −b/2a.

**Worked example.** 2x² − 7x + 3 = 0. D = 49 − 24 = 25 > 0. x = (7 ± 5)/4 = 3 or 1/2.

**Common errors**
- Forgetting that a ≠ 0.
- Writing −b² instead of (−b)² in the formula, or dropping the 2a denominator for both terms.
- Word problems: leaving a negative length/age as a valid root.

> **🧠 Mnemonic — Nature of roots**
> **"D positive: Duo; D zero: Double; D negative: Dead (none real)"**
> D>0 — Duo, two distinct real roots
> D=0 — Double, repeated real root
> D<0 — Dead, no real roots
> *Why it sticks:* three D-words for three cases of D.

### 2.4 Arithmetic progressions — nth term and sum

**Definition.** An **arithmetic progression (AP)** is a sequence in which each term is obtained by adding a fixed number d (common difference) to the previous term.

**Key facts**
1. a = first term; d = aₙ₊₁ − aₙ.
2. Three terms a − d, a, a + d (or five: a − 2d … a + 2d) are handy for sum problems.
3. Three numbers a, b, c are in AP iff 2b = a + c.

**Rules.** nth term: aₙ = a + (n − 1)d. Sum of n terms: Sₙ = n/2 [2a + (n − 1)d] = n/2 (a + l), where l is the last term. Also aₙ = Sₙ − Sₙ₋₁.

**Worked example.** Sum of first 20 terms of 3, 7, 11, … a = 3, d = 4. S₂₀ = 10 [6 + 76] = 820.

**Common errors**
- Using n instead of (n − 1) in the nth-term formula.
- Using n/2 (a + l) when l is not the nth term.

> **🧠 Mnemonic — AP formulas**
> **"a plus n-minus-one d"; "half n, first plus last"**
> aₙ — a + (n − 1)d
> Sₙ — (n/2)(first + last)
> *Why it sticks:* the sum is the average of the first and last terms times the count.

---

## Unit III — Coordinate Geometry (6 marks)

### 3.1 Distance formula

**Definition.** The **distance** between P(x₁, y₁) and Q(x₂, y₂) is the length of segment PQ.

**Key facts**
1. Distance of P(x, y) from the origin = √(x² + y²).
2. Used to prove collinearity (sum of two distances equals the third), and shapes (equal sides, diagonals).
3. Points on x-axis have y = 0; on y-axis x = 0.

**Rules.** PQ = √[(x₂ − x₁)² + (y₂ − y₁)²].

**Worked example.** Distance between (2, 3) and (6, 6): √(16 + 9) = 5.

**Common errors**
- Subtracting x from y terms.
- Forgetting the square root.

> **🧠 Mnemonic — Distance formula**
> **"Pythagoras on the grid"**
> Δx — horizontal leg
> Δy — vertical leg
> d — hypotenuse
> *Why it sticks:* distance is just the hypotenuse of the right triangle formed by Δx and Δy.

### 3.2 Section formula

**Definition.** A point P dividing the segment joining A(x₁, y₁) and B(x₂, y₂) **internally** in the ratio m : n divides AP : PB = m : n.

**Key facts**
1. Midpoint: m = n = 1.
2. Centroid of a triangle (the CBSE syllabus includes midpoint and ratio problems; the centroid formula is commonly used for practice).
3. x-axis divides AB in the ratio −y₁ : y₂.

**Rules.** P = ( (mx₂ + nx₁)/(m + n), (my₂ + ny₁)/(m + n) ). Midpoint = ((x₁ + x₂)/2, (y₁ + y₂)/2).

**Worked example.** Point dividing (4, −3) and (8, 5) in ratio 3 : 1: x = (24 + 4)/4 = 7; y = (15 − 3)/4 = 3. P(7, 3).

**Common errors**
- Swapping m and n (m multiplies the *second* point's coordinates).
- Using the formula for an external point without noting signs.

> **🧠 Mnemonic — Who multiplies whom**
> **"m goes with the far end (x₂), n goes with the first (x₁)"**
> m — multiplies x₂, y₂
> n — multiplies x₁, y₁
> *Why it sticks:* the ratio is cross-matched: the larger share m pulls P towards B.

### 3.3 Area-related applications

**Definition.** The **area of a triangle** with vertices (x₁, y₁), (x₂, y₂), (x₃, y₃) is found directly from coordinates.

**Key facts**
1. Area = 0 means the three points are collinear.
2. Quadrilateral area = sum of two triangles from a diagonal.
3. Area is always taken positive (absolute value).

**Rules.** Area = ½ |x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|.

**Worked example.** A(1, 2), B(3, 6), C(5, 2). Area = ½ |1(6 − 2) + 3(2 − 2) + 5(2 − 6)| = ½ |4 + 0 − 20| = 8 sq. units.

**Common errors**
- Forgetting the absolute value.
- Writing the vertices out of cyclic order within the bracket pattern.

> **🧠 Mnemonic — Area bracket pattern**
> **"x₁ with (y₂ − y₃), then rotate"**
> x₁ — times (y₂ − y₃)
> x₂ — times (y₃ − y₁)
> x₃ — times (y₁ − y₂)
> *Why it sticks:* each x pairs with the difference of the *next* y and the *one after*; the indices rotate 1→2→3→1.

---

## Unit IV — Geometry (15 marks)

### 4.1 Triangles — similarity criteria, basic proportionality theorem

**Definition.** Two triangles are **similar** if their corresponding angles are equal and corresponding sides are proportional (same shape, not necessarily same size).

**Key facts**
1. **Criteria:** AA (or AAA), SSS (sides proportional), SAS (one angle equal, including sides proportional).
2. **BPT (Thales):** a line parallel to one side of a triangle, cutting the other two sides, divides them in the same ratio.
3. Converse of BPT: if a line divides two sides in the same ratio, it is parallel to the third side.
4. Ratio of areas of similar triangles = square of ratio of corresponding sides.
5. Pythagoras: in a right triangle, hypotenuse² = sum of squares of the other two sides; its converse also holds.

**Rules.** In △ABC with DE ∥ BC (D on AB, E on AC): AD/DB = AE/EC. Area(△ABC)/Area(△PQR) = (AB/PQ)² when △ABC ~ △PQR.

**Worked example.** DE ∥ BC, AD = 3, DB = 5, AE = 4.5. Then AE/EC = 3/5, so EC = 4.5 × 5/3 = 7.5.

**Common errors**
- Matching vertices in the wrong order when writing similarity.
- Using AD/AB = AE/EC (mixed part-to-whole and part-to-part).
- Squaring the ratio for lengths or forgetting to square it for areas.

> **🧠 Mnemonic — Similarity criteria**
> **"AA, SSS, SAS — three ways to say 'same shape'"**
> AA — two angles equal
> SSS — three sides proportional
> SAS — one angle equal, sides around it proportional
> *Why it sticks:* ASA/RHS are for congruence; for similarity SAS needs ratios, not equal lengths.

### 4.2 Circles — tangents and their properties

**Definition.** A **tangent** to a circle is a line that touches the circle at exactly one point (the point of contact); a **secant** meets it at two points.

**Key facts**
1. The tangent at any point is perpendicular to the radius through the point of contact.
2. From an external point, exactly two tangents can be drawn, and they are equal in length.
3. A circle has infinitely many tangents; there is no tangent from an interior point.
4. The centre lies on the angle bisector of the angle between the two tangents.
5. The line joining the centre to the external point bisects the angle between tangents and is the perpendicular bisector of the chord of contact.

**Rules.** Length of tangent from point at distance d from centre: √(d² − r²). For a quadrilateral circumscribing a circle: AB + CD = BC + DA.

**Worked example.** Tangent PT from P, OP = 13 cm, r = 5 cm. OT ⊥ PT, so PT = √(169 − 25) = 12 cm.

**Common errors**
- Not drawing the radius to the point of contact.
- Forgetting that the angle between radius and tangent is 90°.

> **🧠 Mnemonic — Tangent properties**
> **"T-E-R: Touch once, Equal pair, Right angle"**
> T — touches at one point only
> E — two tangents from outside are equal
> R — radius at contact is at a right angle
> *Why it sticks:* a three-letter word for three facts.

---

## Unit V — Trigonometry (12 marks)

### 5.1 Trigonometric ratios

**Definition.** In a right triangle, for acute angle θ: sin θ = opposite/hypotenuse, cos θ = adjacent/hypotenuse, tan θ = opposite/adjacent; cosec, sec, cot are reciprocals.

**Key facts**
1. tan θ = sin θ / cos θ; cot θ = cos θ / sin θ.
2. Complementary angles: sin(90° − θ) = cos θ; tan(90° − θ) = cot θ; sec(90° − θ) = cosec θ.
3. Values table:

| θ | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | 1/√2 | √3/2 | 1 |
| cos | 1 | √3/2 | 1/√2 | 1/2 | 0 |
| tan | 0 | 1/√3 | 1 | √3 | not defined |

**Worked example.** If tan A = 3/4, hypotenuse = 5, so sin A = 3/5, cos A = 4/5.

**Common errors**
- Mixing opposite and adjacent relative to the wrong angle.
- Thinking sin and cos can exceed 1.

> **🧠 Mnemonic — Ratios**
> **SOH-CAH-TOA**
> SOH — Sine = Opposite / Hypotenuse
> CAH — Cosine = Adjacent / Hypotenuse
> TOA — Tangent = Opposite / Adjacent
> *Why it sticks:* the standard chant everyone shares.

> **🧠 Mnemonic — sin values at 0°, 30°, 45°, 60°, 90°**
> **"√0, √1, √2, √3, √4 all over 2"**
> sin — √0/2, √1/2, √2/2, √3/2, √4/2 = 0, 1/2, 1/√2, √3/2, 1
> cos — same list in reverse order
> *Why it sticks:* one counting pattern 0–4 gives the whole row.

### 5.2 Identities

**Definition.** A **trigonometric identity** is an equation true for all admissible values of the angle.

**Key facts**
1. sin²θ + cos²θ = 1.
2. 1 + tan²θ = sec²θ.
3. 1 + cot²θ = cosec²θ.
4. Proof strategy: convert everything to sin and cos; work on the more complex side.

**Worked example.** Prove (1 + tan²A)(1 − sin A)(1 + sin A) = 1. LHS = sec²A × (1 − sin²A) = sec²A × cos²A = 1.

**Common errors**
- Treating sin²θ as sin(θ²).
- Cancelling across the equals sign while proving.

> **🧠 Mnemonic — Three identities**
> **"One plus tan-square is sec-square; one plus cot-square is cosec-square"**
> 1 — sin² + cos² = 1
> 2 — 1 + tan² = sec²
> 3 — 1 + cot² = cosec²
> *Why it sticks:* divide the first identity by cos² or sin² to get the other two.

### 5.3 Heights and distances (angles of elevation and depression)

**Definition.** **Angle of elevation:** angle between the horizontal and the line of sight to an object above the horizontal. **Angle of depression:** angle between the horizontal and the line of sight to an object below.

**Key facts**
1. Angle of elevation from the foot equals the angle of depression from the top (alternate angles).
2. Draw a clear right-triangle figure; use tan for height/base.
3. Angles are taken at the observer's eye; account for observer height if stated.

**Rules.** tan θ = height / horizontal distance.

**Worked example.** A tower is seen at elevation 60° from 20 m away. Height = 20 tan 60° = 20√3 ≈ 34.6 m.

**Common errors**
- Marking the angle of depression from the vertical.
- Not adding the observer's height.

> **🧠 Mnemonic — Elevation vs depression**
> **"Elevation looks Up, Depression looks Down, both from the Horizontal"**
> E — elevation: above the horizontal
> D — depression: below the horizontal
> *Why it sticks:* the horizontal is always the reference line, never the vertical.

---

## Unit VI — Mensuration (10 marks)

### 6.1 Areas related to circles — sector and segment

**Definition.** A **sector** is the region bounded by two radii and the arc. A **segment** is the region between a chord and its arc.

**Key facts**
1. Circumference 2πr; area πr² (π ≈ 22/7 unless stated).
2. Minor and major sectors/segments exist.
3. Area of segment = area of sector − area of triangle (minor segment).
4. Area of ring (annulus) = π(R² − r²).

**Rules.** Arc length = (θ/360°) × 2πr. Area of sector = (θ/360°) × πr² = ½ × l × r. Area of minor segment = (θ/360°)πr² − ½ r² sin θ (equilateral-type cases: use triangle area directly).

**Worked example.** Sector of radius 7 cm, angle 90°. Area = (90/360) × (22/7) × 49 = 38.5 cm². Arc = (1/4) × 44 = 11 cm.

**Common errors**
- Using θ in radians with 360°.
- Using the total area when the segment is asked.

> **🧠 Mnemonic — Sector fraction**
> **"θ over 360, times the whole"**
> θ/360 — the fraction of the circle
> × 2πr — gives arc
> × πr² — gives area
> *Why it sticks:* a sector is a slice; take that fraction of the whole thing.

### 6.2 Surface areas and volumes of combinations of solids

**Definition.** Solids such as cone, cylinder, hemisphere and sphere are joined (or one is scooped from another); we compute surface area or volume of the combined solid.

**Key facts**
1. Total surface area of a combination = sum of exposed (visible) curved/flat surfaces only; joined faces are excluded.
2. Volume of combination = sum (or difference) of volumes.
3. Conversion of a solid into another: volume is conserved. Number of small solids = big volume / small volume.
4. Frustum of a cone is a **later NCERT** chapter and not included in the syllabus listing (only combinations are listed).

**Rules.**

| Solid | CSA | TSA | Volume |
|---|---|---|---|
| Cylinder | 2πrh | 2πr(r + h) | πr²h |
| Cone | πrl | πr(r + l) | ⅓πr²h |
| Sphere | — | 4πr² | 4/3 πr³ |
| Hemisphere | 2πr² | 3πr² | 2/3 πr³ |

Slant height l = √(r² + h²).

**Worked example.** A toy: cone (r = 3, h = 4) on a hemisphere (r = 3). l = 5. TSA = πrl + 2πr² = π(15 + 18) = 33π ≈ 103.7 cm². Volume = ⅓π·9·4 + ⅔π·27 = 12π + 18π = 30π ≈ 94.2 cm³.

**Common errors**
- Including the joining circular face twice.
- Using h instead of l in the cone's curved area.

> **🧠 Mnemonic — Surface-area formulas**
> **"Cone is pi-r-l; cylinder is two-pi-r-h"**
> πrl — cone curved surface
> 2πrh — cylinder curved surface
> 2πr² — hemisphere curved surface
> *Why it sticks:* the letters are the clue: cone has l (slant), cylinder has h (height).

---

## Unit VII — Statistics & Probability (11 marks)

### 7.1 Mean, median, mode of grouped data

**Definition.** For grouped (class interval) data, **mean** is the average, **median** the middle value, **mode** the most frequent value, each estimated from the classes.

**Key facts**
1. Empirical relation: 3 Median = Mode + 2 Mean.
2. Cumulative frequency (less-than ogive) is used for median; the median class is the one whose cumulative frequency first exceeds n/2.
3. Modal class is the class with the highest frequency.

**Rules.**
- Direct: Mean = Σfᵢxᵢ / Σfᵢ (xᵢ = class mark).
- Assumed mean: Mean = a + Σfᵢdᵢ / Σfᵢ, dᵢ = xᵢ − a.
- Step deviation: Mean = a + h × Σfᵢuᵢ / Σfᵢ, uᵢ = (xᵢ − a)/h.
- Median = l + [(n/2 − cf)/f] × h.
- Mode = l + [(f₁ − f₀)/(2f₁ − f₀ − f₂)] × h.

(l = lower limit of class, cf = cumulative frequency before it, f = frequency of the class, h = class width, f₀ and f₂ = frequencies before and after the modal class.)

**Worked example.** Classes 0–10, 10–20, 20–30 with f = 5, 8, 7. Marks x = 5, 15, 25. Σfx = 25 + 120 + 175 = 320; Σf = 20; mean = 16.

**Common errors**
- Using class limit instead of class mark.
- Forgetting to make classes continuous.
- Median formula with cf of the median class itself rather than the class before.

> **🧠 Mnemonic — Mode formula**
> **"f₁ minus f₀ on top; two f₁ minus both neighbours below"**
> f₁ — modal class frequency
> f₀ — frequency of the class before
> f₂ — frequency of the class after
> *Why it sticks:* top is the rise from before; bottom is twice the peak minus both neighbours.

> **🧠 Mnemonic — Empirical relation**
> **"Three Medians equal Mode plus two Means" — 3M = Mo + 2Me**
> 3 Median — left side
> Mode + 2 Mean — right side
> *Why it sticks:* the 3-then-2 count mirrors M, M, M.

### 7.2 Classical probability

**Definition.** The **probability** of an event E is P(E) = (number of outcomes favourable to E) / (total number of equally likely outcomes).

**Key facts**
1. 0 ≤ P(E) ≤ 1. Impossible event: 0; sure event: 1.
2. P(E) + P(not E) = 1.
3. Cards: 52 cards, 4 suits of 13; 12 face cards; 26 red; 4 aces. Dice: 6 faces; two dice: 36 outcomes. Coin: 2 outcomes.
4. Sum of probabilities of all elementary events = 1.

**Rules.** P(E) = n(E)/n(S). P(Ē) = 1 − P(E).

**Worked example.** One card from a deck: P(king) = 4/52 = 1/13. P(not king) = 12/13.

**Common errors**
- Treating outcomes as equally likely when they are not (e.g. sum of two dice: 2 to 12 are not equally likely).
- Giving probability > 1 or negative.

> **🧠 Mnemonic — Deck of cards**
> **"52 = 4 × 13; 12 faces; 26 red"**
> 4 — suits: spades, clubs (black); hearts, diamonds (red)
> 13 — cards per suit
> 12 — face cards: J, Q, K × 4
> *Why it sticks:* the numbers multiply back to the deck size.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | HCF vs LCM from prime powers | "HCF: Common-Small; LCM: All-Big" | H — HCF takes only common primes · C — with the smallest power · L — LCM takes all primes · M — with the greatest power |
| 2 | Lemma form | "Dividend = Divisor × Quotient + Remainder" | a — dividend (the bigger number) · b — divisor · q — quotient · r — remainder, always smaller than b |
| 3 | Ending in zero | "Zero needs Two and Five" | 2 — a factor of 2 is needed · 5 — a factor of 5 is needed |
| 4 | Contradiction proof steps | "A-S-C-C: Assume, Square, Conclude-common, Contradict" | A — Assume √p = a/b in lowest terms · S — Square: pb² = a² · C — a and b share the factor p · C — Contradiction with co-prime |
| 5 | Terminating test | "Only 2 and 5 in the basement" | 2 — allowed prime factor of denominator · 5 — allowed prime factor of denominator |
| 6 | Sum and product of zeroes | "Minus-b over a is the sum; c over a is the product" | S — sum of zeroes = −b/a · P — product of zeroes = c/a |
| 7 | Consistency test by ratios | "Same-Same-Same coincide; Same-Same-Diff parallel; Diff cross" | Diff a/b — one point (intersecting) · Same-Same-Same — a, b, c ratios equal: coincident · Same-Same-Diff — a, b equal, c differs: parallel |
| 8 | Nature of roots | "D positive: Duo; D zero: Double; D negative: Dead (none real)" | D>0 — Duo, two distinct real roots · D=0 — Double, repeated real root · D<0 — Dead, no real roots |
| 9 | AP formulas | "a plus n-minus-one d"; "half n, first plus last" | aₙ — a + (n − 1)d · Sₙ — (n/2)(first + last) |
| 10 | Distance formula | "Pythagoras on the grid" | Δx — horizontal leg · Δy — vertical leg · d — hypotenuse |
| 11 | Who multiplies whom | "m goes with the far end (x₂), n goes with the first (x₁)" | m — multiplies x₂, y₂ · n — multiplies x₁, y₁ |
| 12 | Area bracket pattern | "x₁ with (y₂ − y₃), then rotate" | x₁ — times (y₂ − y₃) · x₂ — times (y₃ − y₁) · x₃ — times (y₁ − y₂) |
| 13 | Similarity criteria | "AA, SSS, SAS — three ways to say 'same shape'" | AA — two angles equal · SSS — three sides proportional · SAS — one angle equal, sides around it proportional |
| 14 | Tangent properties | "T-E-R: Touch once, Equal pair, Right angle" | T — touches at one point only · E — two tangents from outside are equal · R — radius at contact is at a right angle |
| 15 | Ratios | SOH-CAH-TOA | SOH — Sine = Opposite / Hypotenuse · CAH — Cosine = Adjacent / Hypotenuse · TOA — Tangent = Opposite / Adjacent |
| 16 | sin values at 0°, 30°, 45°, 60°, 90° | "√0, √1, √2, √3, √4 all over 2" | sin — √0/2, √1/2, √2/2, √3/2, √4/2 = 0, 1/2, 1/√2, √3/2, 1 · cos — same list in reverse order |
| 17 | Three identities | "One plus tan-square is sec-square; one plus cot-square is cosec-square" | 1 — sin² + cos² = 1 · 2 — 1 + tan² = sec² · 3 — 1 + cot² = cosec² |
| 18 | Elevation vs depression | "Elevation looks Up, Depression looks Down, both from the Horizontal" | E — elevation: above the horizontal · D — depression: below the horizontal |
| 19 | Sector fraction | "θ over 360, times the whole" | θ/360 — the fraction of the circle · × 2πr — gives arc · × πr² — gives area |
| 20 | Surface-area formulas | "Cone is pi-r-l; cylinder is two-pi-r-h" | πrl — cone curved surface · 2πrh — cylinder curved surface · 2πr² — hemisphere curved surface |
| 21 | Mode formula | "f₁ minus f₀ on top; two f₁ minus both neighbours below" | f₁ — modal class frequency · f₀ — frequency of the class before · f₂ — frequency of the class after |
| 22 | Empirical relation | "Three Medians equal Mode plus two Means" — 3M = Mo + 2Me | 3 Median — left side · Mode + 2 Mean — right side |
| 23 | Deck of cards | "52 = 4 × 13; 12 faces; 26 red" | 4 — suits: spades, clubs (black); hearts, diamonds (red) · 13 — cards per suit · 12 — face cards: J, Q, K × 4 |

---

## Sources

- NCERT, *Mathematics — Textbook for Class X* (rationalised edition).
- CBSE Secondary Curriculum 2026-27 (cbseacademic.nic.in).
- Parent syllabus: `../PY_Class-10.md` §3.1.
