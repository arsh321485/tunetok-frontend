---
notes_for: school|DL|Class-10
board: CBSE (Delhi)
level: Class 10 (Secondary / Board)
subject: Mathematics (Standard 041 / Basic 241)
textbook: Mathematics, NCERT Class X
session: 2026-27
mnemonic_count: 18
last_written: 2026-10-07
---

# Delhi Class 10 — Mathematics (Standard 041 / Basic 241): Complete Study Notes
*Based on the syllabus in `../DL_Class-10.md` · Textbook: Mathematics, NCERT Class X · Delhi schools present candidates to CBSE*

## How to use these notes
Units and sub-topics follow section 3.1 of the parent syllabus, in order. Each sub-topic gives definition, key facts, rules, a worked example, common errors and (where there is a list or sequence) a mnemonic marked 🧠. All mnemonics are collected in the Master List at the end. Standard and Basic share the same syllabus; Standard papers are harder.

> ⚠️ Unverified — unit weightages (total 80) follow the parent syllabus; confirm against the CBSE Secondary Curriculum 2026-27. Topics shown as removed in the syllabus (area of a triangle in coordinate geometry, frustum, conversion of solids, constructions) are deliberately not covered.

---

## Unit I — Number Systems (Real Numbers, 6 marks)

### 1.1 Euclid's division lemma (illustrative)

**Definition.** **Euclid's division lemma:** for any two positive integers a and b there exist unique whole numbers q and r such that a = bq + r, with 0 ≤ r < b.

**Key facts**
1. a is the dividend, b the divisor, q the quotient, r the remainder.
2. r = 0 exactly when b divides a.
3. Applying the lemma repeatedly is **Euclid's division algorithm**, used to find the HCF.
4. Consequence: any positive integer is of the form 2q or 2q + 1; of the form 3q, 3q + 1, 3q + 2; and so on.

**Rules**
- Algorithm for HCF(a, b), a > b: write a = bq + r; if r ≠ 0, repeat with (b, r); the divisor at the step where the remainder becomes 0 is the HCF.

**Worked example.** Find HCF(135, 225).
225 = 135 × 1 + 90
135 = 90 × 1 + 45
90 = 45 × 2 + 0
Remainder is 0, so HCF = 45.

**Common errors**
- Making the remainder equal to or larger than the divisor.
- Taking the last remainder (0) as the HCF instead of the last non-zero divisor.

> **🧠 Mnemonic — Division lemma**
> **DDQR**
> D — Dividend = Divisor × Quotient + Remainder
> *Why it sticks:* "Dividend equals Divisor Quotient Remainder" is the familiar primary-school check, just promoted to a theorem with 0 ≤ r < b.

### 1.2 Fundamental Theorem of Arithmetic

**Definition.** The **Fundamental Theorem of Arithmetic:** every composite number can be expressed (factorised) as a product of primes, and this factorisation is unique apart from the order of the prime factors.

**Key facts**
1. 1 is neither prime nor composite.
2. 2 is the only even prime.
3. Numbers ending in 0 have both 2 and 5 as prime factors.
4. If a number is of the form 4ⁿ, 6ⁿ etc., check its prime factors to decide whether it can end in 0 (needs both 2 and 5).

**Rules**
- Prime factorisation by repeated division (factor tree).
- A number ends in digit 0 only if its factorisation contains 2 and 5.

**Worked example.** Factorise 3825: 3825 = 5 × 765 = 5 × 5 × 153 = 5² × 9 × 17 = 3² × 5² × 17.

**Common errors**
- Stopping at a composite factor (e.g. leaving 9 unfactorised).
- Calling 1 a prime.

### 1.3 Proofs of irrationality of √2, √3, √5

**Definition.** A number is **irrational** if it cannot be written as p/q with integers p, q and q ≠ 0. The proofs use **contradiction**.

**Key facts**
1. Theorem used: if a prime p divides a², then p divides a.
2. Sum, difference, product or quotient of a non-zero rational and an irrational is irrational.
3. √p is irrational for every prime p.

**Rules (proof template for √p)**
1. Assume √p = a/b, a and b co-prime integers, b ≠ 0.
2. Square: pb² = a², so p divides a², hence p divides a.
3. Write a = pc. Then pb² = p²c², so b² = pc²; p divides b² hence b.
4. So p divides both a and b, contradicting co-primality. Hence √p is irrational.

**Worked example.** Prove 3 + 2√5 is irrational. Suppose it equals a rational r. Then √5 = (r − 3)/2 is rational, contradicting the irrationality of √5. Hence 3 + 2√5 is irrational.

**Common errors**
- Forgetting to state "a and b are co-prime" at the start.
- Concluding without naming the contradiction.

> **🧠 Mnemonic — Steps of irrationality proof**
> **ASWC**
> A — Assume rational a/b in lowest terms
> S — Square it
> W — p divides a² so p divides a, then p divides b
> C — Contradiction with co-prime
> *Why it sticks:* "A Smart Way to Contradict".

### 1.4 HCF and LCM

**Definition.** **HCF** is the largest positive integer dividing each of the numbers; **LCM** is the smallest positive integer divisible by each.

**Key facts**
1. HCF = product of the smallest power of each common prime factor.
2. LCM = product of the greatest power of each prime factor appearing.
3. For two positive integers a and b: HCF(a, b) × LCM(a, b) = a × b.
4. The product rule does **not** hold for three numbers.
5. HCF divides LCM.

**Worked example.** 12 = 2² × 3, 18 = 2 × 3². HCF = 2 × 3 = 6; LCM = 2² × 3² = 36. Check 6 × 36 = 216 = 12 × 18.

**Common errors**
- Using greatest power for HCF (or smallest for LCM).
- Applying the product rule to three numbers.

> **🧠 Mnemonic — Powers in HCF vs LCM**
> **HS-LG**
> H — HCF takes the Smallest power of common primes
> L — LCM takes the Greatest power of all primes
> *Why it sticks:* HCF is "highest common" but made of the *smallest* powers; flip the intuition.

---

## Unit II — Algebra (20 marks)

### 2.1 Zeroes and coefficients of a polynomial

**Definition.** A **polynomial** p(x) is an expression of the form aₙxⁿ + … + a₁x + a₀. A **zero** is a value k with p(k) = 0; geometrically it is where the graph meets the x-axis.

**Key facts**
1. Degree 1 is linear, 2 quadratic, 3 cubic.
2. A polynomial of degree n has at most n zeroes.
3. A quadratic graph is a parabola: opens upward if a > 0, downward if a < 0; it cuts the x-axis at 0, 1 or 2 points.

**Rules**
- Quadratic ax² + bx + c with zeroes α, β: α + β = −b/a; αβ = c/a.
- Quadratic with given sum S and product P: x² − Sx + P.
- Cubic ax³ + bx² + cx + d with zeroes α, β, γ: α + β + γ = −b/a; αβ + βγ + γα = c/a; αβγ = −d/a.

**Worked example.** Find a quadratic with zeroes 3 and −2. Sum = 1, product = −6 so x² − x − 6.

**Common errors**
- Dropping the minus sign in −b/a.
- Writing x² + Sx + P.

> **🧠 Mnemonic — Sum and product of zeroes**
> **"minus b by a, c by a"**
> Sum of zeroes = −b/a
> Product of zeroes = c/a
> *Why it sticks:* the rhythm "minus-b-by-a, see-by-a" follows the order of the coefficients a, b, c.

### 2.2 Graphical and algebraic solution of a pair of linear equations (substitution and elimination)

**Definition.** A **pair of linear equations in two variables** is a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0. A solution is an ordered pair (x, y) satisfying both.

**Key facts**
1. Graphically each equation is a straight line; the solution is the intersection point.
2. **Substitution:** express one variable in terms of the other, substitute.
3. **Elimination:** multiply to equalise one coefficient, add or subtract to eliminate it.
4. Cross-multiplication is an extension, not separately required here.

**Rules**
- Substitution: from one equation get y = …; put into the other; solve; back-substitute.
- Elimination: make coefficients of one variable numerically equal; add if signs differ, subtract if the same.

**Worked example.** Solve x + y = 14, x − y = 4. Add: 2x = 18, x = 9; y = 5. Check: 9 + 5 = 14, 9 − 5 = 4. ✓

**Common errors**
- Subtracting when signs are opposite (and vice versa).
- Not back-substituting to find the second variable.
- Plotting too few points or with unequal scale.

### 2.3 Consistency of a pair of linear equations

**Definition.** A pair is **consistent** if it has at least one solution, and **inconsistent** if it has none.

**Rules**

| Condition | Lines | Solutions |
|---|---|---|
| a₁/a₂ ≠ b₁/b₂ | Intersecting | Unique; consistent |
| a₁/a₂ = b₁/b₂ = c₁/c₂ | Coincident | Infinitely many; consistent (dependent) |
| a₁/a₂ = b₁/b₂ ≠ c₁/c₂ | Parallel | None; inconsistent |

**Worked example.** For 2x + 3y = 7 and 4x + 6y = 15: 2/4 = 3/6 = 1/2 but 7/15 ≠ 1/2, so the lines are parallel; no solution.

**Common errors**
- Comparing a₁/b₁ with a₂/b₂ instead of a₁/a₂ with b₁/b₂.
- Forgetting to bring both equations to the form ax + by + c = 0 (note the sign of c).

> **🧠 Mnemonic — Consistency conditions**
> **"Different = One, Same = Many, Almost-same = None"**
> Ratios of a and b different → one solution (intersecting)
> All three ratios equal → infinitely many (coincident)
> a, b ratios equal but c differs → none (parallel)
> *Why it sticks:* "almost the same line" is a parallel line that never meets.

### 2.4 Word problems on pairs of linear equations

**Definition.** A **word problem** is translated into two equations by assigning variables to the two unknowns.

**Key facts**
1. Common types: numbers/digits, ages, speed-distance (upstream/downstream), cost, fractions, geometry.
2. Two-digit number with digits x (tens) and y (units): 10x + y; reversed 10y + x.
3. Upstream speed = u − v; downstream = u + v (u boat speed, v stream speed).

**Worked example.** The sum of a two-digit number and the number formed by reversing its digits is 66, and the digits differ by 2. Find it. 
(10x + y) + (10y + x) = 66, so x + y = 6. With x − y = 2: x = 4, y = 2. The number is 42. (If y − x = 2, the number is 24; both satisfy.)

**Common errors**
- Writing "xy" for the number instead of 10x + y.
- Omitting units or the final worded answer.

### 2.5 Standard form of a quadratic

**Definition.** A **quadratic equation** in x is ax² + bx + c = 0, where a, b, c are real numbers and a ≠ 0.

**Key facts**
1. At most two roots.
2. A **root** is a value of x satisfying the equation.
3. Not every equation that looks quadratic is: check that the x² term survives after simplifying (e.g. x² + x = x² + 3 is linear).

**Worked example.** (x + 1)² = 2(x − 3) → x² + 2x + 1 = 2x − 6 → x² + 7 = 0: quadratic with a = 1, b = 0, c = 7.

**Common errors**
- Calling an equation quadratic without simplifying; ignoring a ≠ 0.

### 2.6 Solution of a quadratic by factorisation

**Definition.** **Factorisation method:** split the middle term bx into two terms whose product is ac and sum is b, then use the **zero-product rule**: if pq = 0 then p = 0 or q = 0.

**Rules**
- Find m, n with m + n = b and mn = ac; write ax² + mx + nx + c; group.

**Worked example.** 6x² − x − 2 = 0. ac = −12, b = −1: m = −4, n = 3. 6x² − 4x + 3x − 2 = 2x(3x − 2) + 1(3x − 2) = (2x + 1)(3x − 2). Roots: x = −1/2, 2/3.

**Common errors**
- Setting the product equal to a number other than 0 and then equating factors.
- Sign slips when splitting the middle term.

### 2.7 Solution of a quadratic by the quadratic formula

**Definition.** The **quadratic formula** gives the roots of ax² + bx + c = 0 (a ≠ 0) by completing the square.

**Rules**
- x = (−b ± √(b² − 4ac)) / 2a, valid when b² − 4ac ≥ 0 (for real roots).

**Worked example.** 2x² − 7x + 3 = 0: D = 49 − 24 = 25; x = (7 ± 5)/4 = 3 or 1/2.

**Common errors**
- Dividing only part of the numerator by 2a.
- Putting −b as b, or mishandling b² when b is negative (b² is always positive).

> **🧠 Mnemonic — Quadratic formula (song)**
> **"x equals minus b, plus or minus the square root of b squared minus four a c, all over two a"**
> *Why it sticks:* chant it to a simple tune; the pattern −b ± √(b² − 4ac) over 2a is the entire formula.

### 2.8 Discriminant and nature of roots

**Definition.** The **discriminant** D = b² − 4ac decides the nature of the roots of ax² + bx + c = 0.

**Rules**

| D | Roots |
|---|---|
| D > 0 | Two distinct real roots |
| D = 0 | Two equal real roots, x = −b/2a |
| D < 0 | No real roots |

**Worked example.** Find k so that kx² − 6x − 1 = 0 has real roots. D = 36 + 4k ≥ 0 → k ≥ −9 (with k ≠ 0).

**Common errors**
- Forgetting a ≠ 0 in the final range of k.
- Using D > 0 when the question says "real roots" (which includes D = 0).

> **🧠 Mnemonic — Nature of roots**
> **"Positive Pair, Zero Twins, Negative None"**
> D > 0 → two distinct real roots
> D = 0 → equal (twin) roots
> D < 0 → no real roots
> *Why it sticks:* matches the count 2 / 1 repeated / 0 of x-axis touches.

### 2.9 nth term of an AP

**Definition.** An **arithmetic progression** is a list of numbers in which each term after the first is obtained by adding a fixed number d, the **common difference**.

**Rules**
- aₙ = a + (n − 1)d, where a is the first term.
- d = a₂ − a₁ = aₙ₊₁ − aₙ.
- Three terms a, b, c are in AP if 2b = a + c.

**Worked example.** Find the 20th term of 3, 8, 13, … a = 3, d = 5; a₂₀ = 3 + 19 × 5 = 98.

**Common errors**
- Using n instead of (n − 1) in aₙ = a + (n − 1)d.
- Computing d as a₁ − a₂.

### 2.10 Sum of the first n terms of an AP

**Definition.** **Sₙ** is the sum of the first n terms of an AP.

**Rules**
- Sₙ = (n/2)[2a + (n − 1)d]
- Sₙ = (n/2)(a + l), where l is the last term.
- aₙ = Sₙ − Sₙ₋₁.

**Worked example.** Sum of first 22 terms of 8, 3, −2, …: a = 8, d = −5; S₂₂ = 11[16 + 21(−5)] = 11 × (−89) = −979.

**Common errors**
- Using the formula with l when l is not the n-th term.
- Sign errors with negative d.

> **🧠 Mnemonic — AP formulas**
> **"a plus n-minus-one d; n by two times first-plus-last"**
> aₙ = a + (n − 1)d
> Sₙ = (n/2)(a + l)
> *Why it sticks:* the sum is "average of first and last, times n" — the Gauss pairing idea.

---

## Unit III — Coordinate Geometry (6 marks)

### 3.1 Distance formula

**Definition.** The **distance** between P(x₁, y₁) and Q(x₂, y₂) is the length of segment PQ, obtained by Pythagoras on a right triangle with legs |x₂ − x₁| and |y₂ − y₁|.

**Key facts**
1. Distance of P(x, y) from the origin = √(x² + y²).
2. Collinear: sum of two distances equals the third.
3. Triangle types: three equal sides = equilateral; two equal = isosceles; a² + b² = c² = right-angled.
4. Parallelogram: diagonals bisect (same midpoint); rhombus: all sides equal; rectangle: equal diagonals; square: all sides and diagonals equal.

**Rules**
- PQ = √[(x₂ − x₁)² + (y₂ − y₁)²]

**Worked example.** Distance between (2, 3) and (4, 1): √(4 + 4) = √8 = 2√2.

**Common errors**
- Forgetting the square root, or adding the coordinates before squaring each difference.
- Treating collinearity as "distances equal".

### 3.2 Section formula (internal division)

**Definition.** A point P divides the segment joining A(x₁, y₁) and B(x₂, y₂) **internally in the ratio m : n** if P lies between A and B with AP : PB = m : n.

**Rules**
- P = ((m x₂ + n x₁)/(m + n), (m y₂ + n y₁)/(m + n))
- Midpoint (m = n = 1): ((x₁ + x₂)/2, (y₁ + y₂)/2).
- To find the ratio in which a line (e.g. x-axis) divides AB, let the ratio be k : 1 and set the corresponding coordinate to its value.

**Worked example.** Point dividing (4, −3) and (8, 5) in ratio 3 : 1: x = (3×8 + 1×4)/4 = 7; y = (3×5 + 1×(−3))/4 = 3. P(7, 3).

**Common errors**
- Cross-multiplying wrongly: m goes with the **second** point's coordinates.
- Using the midpoint formula for any ratio.

> **🧠 Mnemonic — Section formula**
> **"m with the far one"**
> m multiplies x₂ and y₂ (the point farther from A's side)
> n multiplies x₁ and y₁
> denominator m + n
> *Why it sticks:* the point closer to A (smaller AP, i.e. m small) gets less pull from B.

---

## Unit IV — Geometry (Triangles and Circles, 15 marks)

### 4.1 Similarity of triangles — criteria and theorems

**Definition.** Two triangles are **similar** if their corresponding angles are equal and corresponding sides are in the same ratio. All congruent figures are similar but not conversely.

**Key facts / Rules (criteria)**
1. **AAA** (or AA): corresponding angles equal.
2. **SSS:** corresponding sides in the same ratio.
3. **SAS:** one angle equal and the sides including it in the same ratio.
4. Ratio of areas of similar triangles = square of the ratio of corresponding sides.
5. Pythagoras theorem and its converse follow from similarity.
6. In a right triangle, the altitude on the hypotenuse splits it into triangles similar to each other and to the whole.

**Worked example.** Similar triangles have sides in ratio 3 : 5; areas ratio 9 : 25. If the smaller area is 18 cm², the larger is 18 × 25/9 = 50 cm².

**Common errors**
- Writing similarity with wrong vertex order (ΔABC ~ ΔPQR means A↔P etc.).
- Using the side ratio instead of its square for areas.

> **🧠 Mnemonic — Similarity criteria**
> **"AAA, SSS, SAS" — "A Simple Shape Always Same-looking"**
> AA/AAA — equal angles
> SSS — proportional sides
> SAS — one equal angle between proportional sides
> *Why it sticks:* ASA and RHS belong to congruence; similarity has ratios or angles only.

### 4.2 Basic proportionality theorem

**Definition.** **Basic Proportionality Theorem (Thales):** if a line is drawn parallel to one side of a triangle to intersect the other two sides in distinct points, it divides the two sides in the same ratio.

**Rules**
- In ΔABC with DE ∥ BC (D on AB, E on AC): AD/DB = AE/EC.
- **Converse:** if a line divides two sides of a triangle in the same ratio, it is parallel to the third side.
- Also AD/AB = AE/AC = DE/BC (from similarity).

**Worked example.** DE ∥ BC, AD = 2 cm, DB = 3 cm, AE = 4 cm; EC = AE × DB/AD = 4 × 3/2 = 6 cm.

**Common errors**
- Writing AD/AB = AE/EC (mixing part with whole on one side only).
- Applying BPT without parallel lines.

### 4.3 Tangent to a circle

**Definition.** A **tangent** to a circle is a line that touches the circle at exactly one point, the **point of contact**. A **secant** meets it in two points.

**Key facts**
1. **Theorem:** the tangent at any point is perpendicular to the radius through the point of contact.
2. A circle has infinitely many tangents (one at each point).
3. A tangent is the limiting case of a secant when the two intersection points coincide.

**Worked example.** From the centre O, OQ = 25 cm; tangent PQ touches at P, radius 7 cm. OP ⊥ PQ so PQ = √(25² − 7²) = √576 = 24 cm.

**Common errors**
- Forgetting the 90° at the point of contact; using the hypotenuse incorrectly (OQ is the hypotenuse).

### 4.4 Number of tangents from a point

**Definition.** The number of tangents from a point P to a circle depends on P's position.

**Key facts**
1. P inside the circle: **no** tangent.
2. P on the circle: **exactly one** tangent.
3. P outside the circle: **exactly two** tangents.

> **🧠 Mnemonic — Tangents from a point**
> **"In-0, On-1, Out-2"**
> Inside → 0 tangents
> On → 1 tangent
> Outside → 2 tangents
> *Why it sticks:* the count rises as you step outwards.

**Worked example.** A point 5 cm from the centre of a circle of radius 6 cm: inside, so no tangent can be drawn.

**Common errors**
- Saying two tangents can be drawn from an interior point.

### 4.5 Theorem on lengths of tangents

**Definition.** **Theorem:** the lengths of the tangents drawn from an external point to a circle are equal.

**Rules**
- If PA and PB are tangents from P to a circle with centre O: PA = PB; ∠APO = ∠BPO; OP bisects ∠AOB.
- Quadrilateral circumscribed about a circle: AB + CD = AD + BC.

**Worked example.** Tangent lengths from P are 12 cm; the radius is 5 cm. Distance OP = √(12² + 5²) = 13 cm.

**Common errors**
- Assuming tangents from different external points are equal; applying PA = PB when P is on the circle.

---

## Unit V — Trigonometry (12 marks)

### 5.1 Trigonometric ratios

**Definition.** In a right-angled triangle, for an acute angle θ: **sin θ** = opposite/hypotenuse; **cos θ** = adjacent/hypotenuse; **tan θ** = opposite/adjacent; cosec θ = 1/sin θ; sec θ = 1/cos θ; cot θ = 1/tan θ.

**Key facts**
1. tan θ = sin θ/cos θ; cot θ = cos θ/sin θ.
2. Ratios depend on the angle only, not on the size of the triangle.
3. sin and cos of an acute angle are always between 0 and 1.
4. Complementary angles: sin(90° − θ) = cos θ; cos(90° − θ) = sin θ; tan(90° − θ) = cot θ; sec(90° − θ) = cosec θ; cosec(90° − θ) = sec θ; cot(90° − θ) = tan θ.

**Worked example.** If sin A = 3/5, then adjacent = √(25 − 9) = 4, so cos A = 4/5, tan A = 3/4.

**Common errors**
- Mixing opposite and adjacent relative to the chosen angle.
- Treating sin θ as sin × θ.

> **🧠 Mnemonic — SOH-CAH-TOA**
> **SOH-CAH-TOA**
> SOH — Sin = Opposite / Hypotenuse
> CAH — Cos = Adjacent / Hypotenuse
> TOA — Tan = Opposite / Adjacent
> *Why it sticks:* a single chantable word; the Hindi version "Pandit Badri Prasad Har Har Bole, Sona Chandi Tamba" encodes Perpendicular/Hypotenuse, Base/Hypotenuse, Perpendicular/Base — Sin, Cos, Tan.

### 5.2 Trigonometric ratios of 0°, 30°, 45°, 60°, 90°

**Definition.** These are the standard angles whose ratios are tabulated exactly.

**Key facts**

| θ | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | 1/√2 | √3/2 | 1 |
| cos | 1 | √3/2 | 1/√2 | 1/2 | 0 |
| tan | 0 | 1/√3 | 1 | √3 | not defined |
| cosec | not defined | 2 | √2 | 2/√3 | 1 |
| sec | 1 | 2/√3 | √2 | 2 | not defined |
| cot | not defined | √3 | 1 | 1/√3 | 0 |

**Worked example.** Evaluate sin 60° cos 30° + sin 30° cos 60° = (√3/2)(√3/2) + (1/2)(1/2) = 3/4 + 1/4 = 1.

**Common errors**
- Swapping the sin and cos columns; stating tan 90° = ∞ as a value (it is not defined).

> **🧠 Mnemonic — Table of sin values**
> **0, 1, 2, 3, 4 under a root, divided by 2**
> sin θ for 0°, 30°, 45°, 60°, 90° = √0/2, √1/2, √2/2, √3/2, √4/2 = 0, 1/2, 1/√2, √3/2, 1
> cos θ = the same list reversed
> tan θ = sin ÷ cos
> *Why it sticks:* one counting pattern 0-1-2-3-4 generates both rows.

### 5.3 Trigonometric identities

**Definition.** An **identity** is an equation true for all values of the angle for which both sides are defined.

**Rules**
1. sin²θ + cos²θ = 1
2. 1 + tan²θ = sec²θ
3. 1 + cot²θ = cosec²θ
- Derivations: divide the first by cos²θ and sin²θ respectively.

**Worked example.** Prove (1 + tan²A)(1 − sin A)(1 + sin A) = 1.
(1 + tan²A) = sec²A; (1 − sin A)(1 + sin A) = 1 − sin²A = cos²A. Product = sec²A cos²A = 1. ∎

**Common errors**
- Writing sin²θ − cos²θ = 1.
- Proving by moving terms across the "=" sign; instead work on one side (LHS) to reach the RHS.

> **🧠 Mnemonic — Three identities**
> **"One-One-One: s-c, t-s, c-c"**
> sin² + cos² = 1
> 1 + tan² = sec²
> 1 + cot² = cosec²
> *Why it sticks:* the second and third are the first divided by cos² and sin²; remember one, derive two.

### 5.4 Heights and distances — angles of elevation and depression (30°, 45°, 60°)

**Definition.** The **angle of elevation** is the angle between the horizontal and the line of sight to an object above the horizontal. The **angle of depression** is the angle between the horizontal and the line of sight to an object below it.

**Key facts**
1. The angle of elevation from A to B equals the angle of depression from B to A (alternate angles).
2. Problems are limited to 30°, 45°, 60°.
3. The line of sight is the straight line from the observer's eye to the object.

**Rules**
- Draw the diagram, mark the right triangle, choose tan (height/base) usually.
- height = distance × tan(angle of elevation).

**Worked example.** From a point 30 m from the foot of a tower, the angle of elevation of the top is 60°. Height = 30 tan 60° = 30√3 ≈ 51.96 m (√3 = 1.732).

**Common errors**
- Measuring the angle from the vertical; ignoring the observer's eye height when given.
- Using the angle of depression as elevation without using alternate angles.

---

## Unit VI — Mensuration (10 marks)

### 6.1 Area of a sector and segment

**Definition.** A **sector** is the region bounded by two radii and the arc between them. A **segment** is the region between a chord and its arc (minor segment for the smaller portion).

**Rules** (θ is the angle at the centre in degrees, r the radius)
- Length of arc = (θ/360°) × 2πr
- Area of sector = (θ/360°) × πr²
- Area of segment = area of sector − area of triangle (minor segment)
- Area of triangle (with sides r, r and included angle θ) = ½ r² sin θ; for θ = 90°, ½ r²; for θ = 60°, (√3/4)r²
- Area of major segment = πr² − area of minor segment.

**Worked example.** Sector of radius 14 cm, angle 60°: area = (60/360) × (22/7) × 14 × 14 = 102.67 cm². Segment: triangle (equilateral, side 14) = (√3/4) × 196 = 84.87 cm²; segment ≈ 102.67 − 84.87 = 17.80 cm².

**Common errors**
- Using 2πr in the sector area formula; or πr² in arc length.
- Forgetting to subtract the triangle for the segment.
- Using π = 22/7 when r is not a multiple of 7 (use as the question directs).

> **🧠 Mnemonic — Arc and sector**
> **"Fraction of the whole circle"**
> Fraction = θ/360°
> Arc = fraction × circumference (2πr)
> Sector = fraction × area (πr²)
> *Why it sticks:* a sector is a slice of pizza — take that fraction of the whole.

### 6.2 Surface area and volume of combinations of solids (cube, cuboid, sphere, hemisphere, cylinder, cone)

**Definition.** A **combination of solids** is a solid formed by joining two or more of the basic solids. Its **total surface area** is the sum of the visible surfaces; its **volume** is the sum of the component volumes.

**Key facts / Rules**

| Solid | CSA/LSA | TSA | Volume |
|---|---|---|---|
| Cube (side a) | 4a² | 6a² | a³ |
| Cuboid (l, b, h) | 2h(l + b) | 2(lb + bh + hl) | lbh |
| Cylinder (r, h) | 2πrh | 2πr(r + h) | πr²h |
| Cone (r, h, slant l) | πrl | πr(l + r) | ⅓πr²h |
| Sphere (r) | 4πr² | 4πr² | 4/3 πr³ |
| Hemisphere (r) | 2πr² | 3πr² | 2/3 πr³ |

- Slant height l = √(r² + h²).
- When two solids are joined, the area of the joined faces is not exposed and is not counted.
- Frustum and conversion of one solid into another are **removed** from the syllabus.

**Worked example.** A toy is a cone of radius 3.5 cm on a hemisphere of the same radius; total height 15.5 cm. Cone height = 15.5 − 3.5 = 12 cm; slant = √(3.5² + 12²) = 12.5 cm. TSA = πrl + 2πr² = π(3.5)(12.5) + 2π(3.5)² = π(43.75 + 24.5) = 68.25π ≈ 214.5 cm² (π = 22/7).

**Common errors**
- Counting the circular base of the cone where it joins the hemisphere.
- Using h instead of l for curved surface area of a cone.
- Mixing units (cm and m).

> **🧠 Mnemonic — Solid formulas**
> **"Cone is one-third of cylinder; hemisphere is half of sphere"**
> Volume cone = ⅓ × cylinder volume
> Volume hemisphere = ½ × 4/3 πr³ = 2/3 πr³
> Sphere surface = 4πr², hemisphere TSA = 3πr² (curved 2πr² + flat πr²)
> *Why it sticks:* build every formula from the cylinder and the sphere.

---

## Unit VII — Statistics and Probability (11 marks)

### 7.1 Mean, median and mode of grouped data

**Definition.** For grouped data (class intervals with frequencies): the **mean** is the average, the **median** the middle value, the **mode** the most frequent value.

**Rules**
- Mean (direct): x̄ = Σfᵢxᵢ / Σfᵢ, xᵢ = class mark = (upper + lower limit)/2.
- Assumed mean: x̄ = a + Σfᵢdᵢ / Σfᵢ, dᵢ = xᵢ − a.
- Step-deviation: x̄ = a + h × Σfᵢuᵢ / Σfᵢ, uᵢ = (xᵢ − a)/h.
- Median = l + [(n/2 − cf)/f] × h, where l = lower limit of the median class, n = Σf, cf = cumulative frequency of the class preceding the median class, f = frequency of the median class, h = class size. The median class is the class whose cumulative frequency first reaches or exceeds n/2.
- Mode = l + [(f₁ − f₀)/(2f₁ − f₀ − f₂)] × h, where l = lower limit of the modal class (highest frequency), f₁ its frequency, f₀ the frequency of the preceding class, f₂ of the succeeding class.
- Empirical relation: 3 Median = Mode + 2 Mean.
- Classes must be continuous (inclusive classes are adjusted by 0.5 first).

**Worked example (median).** Classes 0–10, 10–20, 20–30, 30–40 with f = 5, 8, 10, 7; n = 30. cf = 5, 13, 23, 30. n/2 = 15 lies in 20–30: l = 20, cf = 13, f = 10, h = 10. Median = 20 + (15 − 13)/10 × 10 = 22.

**Common errors**
- Using the class limit instead of the class mark as xᵢ.
- Taking the class with f = n/2 itself as the median class rather than the first cumulative frequency ≥ n/2.
- In mode, mixing up f₀ and f₂.

> **🧠 Mnemonic — Median formula symbols**
> **"L plus n-by-2 minus c f over f times h"**
> l — lower limit of median class
> n/2 − cf — how far into the class we must go
> f — frequency of median class; h — class width
> *Why it sticks:* "start at the lower limit, walk the needed fraction of the class width".

### 7.2 Classical definition of probability; simple problems on a single event

**Definition.** The **probability** of an event E is P(E) = (number of outcomes favourable to E)/(total number of equally likely outcomes).

**Key facts**
1. 0 ≤ P(E) ≤ 1.
2. P(sure event) = 1; P(impossible event) = 0.
3. P(E) + P(not E) = 1.
4. Sum of probabilities of all elementary events of an experiment is 1.
5. Cards: 52 cards, 4 suits of 13; 12 face cards (K, Q, J); 26 red, 26 black; 4 aces.
6. Dice: a fair die has outcomes 1–6; two dice have 36 outcomes. A coin has 2 outcomes; two coins 4; three coins 8.

**Worked example.** One card is drawn from 52. P(a king of red colour) = 2/52 = 1/26.

**Common errors**
- Counting unequal outcomes (e.g. sum of two dice has 11 values but they are not equally likely).
- Giving an answer larger than 1, or a negative probability.
- Forgetting that P(not E) = 1 − P(E).

> **🧠 Mnemonic — Probability**
> **"Favourable over Total, between Zero and One"**
> P(E) = favourable / total
> 0 ≤ P(E) ≤ 1
> P(E) + P(not E) = 1
> *Why it sticks:* a fraction can never exceed the whole.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Division lemma | DDQR | D — Dividend = Divisor × Quotient + Remainder |
| 2 | Steps of irrationality proof | ASWC | A — Assume rational a/b in lowest terms; S — Square it; W — p divides a² so p divides a, then p divides b; C — Contradiction with co-prime |
| 3 | Powers in HCF vs LCM | HS-LG | H — HCF takes the Smallest power of common primes; L — LCM takes the Greatest power of all primes |
| 4 | Sum and product of zeroes | "minus b by a, c by a" | Sum of zeroes = −b/a; Product of zeroes = c/a |
| 5 | Consistency conditions | "Different = One, Same = Many, Almost-same = None" | Ratios of a and b different → one solution (intersecting); All three ratios equal → infinitely many (coincident); a, b ratios equal but c differs → none (parallel) |
| 6 | Quadratic formula (song) | "x equals minus b, plus or minus the square root of b squared minus four a c, all over two a" |  |
| 7 | Nature of roots | "Positive Pair, Zero Twins, Negative None" | D > 0 → two distinct real roots; D = 0 → equal (twin) roots; D < 0 → no real roots |
| 8 | AP formulas | "a plus n-minus-one d; n by two times first-plus-last" | aₙ = a + (n − 1)d; Sₙ = (n/2)(a + l) |
| 9 | Section formula | "m with the far one" | m multiplies x₂ and y₂ (the point farther from A's side); n multiplies x₁ and y₁; denominator m + n |
| 10 | Similarity criteria | "AAA, SSS, SAS" — "A Simple Shape Always Same-looking" | AA/AAA — equal angles; SSS — proportional sides; SAS — one equal angle between proportional sides |
| 11 | Tangents from a point | "In-0, On-1, Out-2" | Inside → 0 tangents; On → 1 tangent; Outside → 2 tangents |
| 12 | SOH-CAH-TOA | SOH-CAH-TOA | SOH — Sin = Opposite / Hypotenuse; CAH — Cos = Adjacent / Hypotenuse; TOA — Tan = Opposite / Adjacent |
| 13 | Table of sin values | 0, 1, 2, 3, 4 under a root, divided by 2 | sin θ for 0°, 30°, 45°, 60°, 90° = √0/2, √1/2, √2/2, √3/2, √4/2 = 0, 1/2, 1/√2, √3/2, 1; cos θ = the same list reversed; tan θ = sin ÷ cos |
| 14 | Three identities | "One-One-One: s-c, t-s, c-c" | sin² + cos² = 1; 1 + tan² = sec²; 1 + cot² = cosec² |
| 15 | Arc and sector | "Fraction of the whole circle" | Fraction = θ/360°; Arc = fraction × circumference (2πr); Sector = fraction × area (πr²) |
| 16 | Solid formulas | "Cone is one-third of cylinder; hemisphere is half of sphere" | Volume cone = ⅓ × cylinder volume; Volume hemisphere = ½ × 4/3 πr³ = 2/3 πr³; Sphere surface = 4πr², hemisphere TSA = 3πr² (curved 2πr² + flat πr²) |
| 17 | Median formula symbols | "L plus n-by-2 minus c f over f times h" | l — lower limit of median class; n/2 − cf — how far into the class we must go; f — frequency of median class; h — class width |
| 18 | Probability | "Favourable over Total, between Zero and One" | P(E) = favourable / total; 0 ≤ P(E) ≤ 1; P(E) + P(not E) = 1 |

---

## Sources
- NCERT Mathematics Class X (rationalised, 2024-25 onward).
- CBSE Secondary Curriculum 2026-27, Mathematics Standard (041) and Basic (241).
- Parent syllabus: `../DL_Class-10.md`.
