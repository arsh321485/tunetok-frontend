---
notes_for: school|UK|Class-10
board: Uttarakhand Board of School Education (UBSE)
level: Class 10 (High School / Board)
subject: Mathematics
textbook: Mathematics, Class 10 (NCERT)
session: 2026-27
mnemonic_count: 38
last_written: 2026-10-08
---

# Uttarakhand (UBSE) Class 10 — Mathematics: Complete Study Notes
*Based on the syllabus in `../UK_Class-10.md` §3.1 · Textbook: NCERT Mathematics Class 10 · 80 marks theory (3 hours) + 20 internal*

## How to use these notes
Seven units follow the UBSE weightage table (6+20+6+15+12+10+11 = 80). Each chapter gets a `###` heading and each listed sub-topic a `####` heading, in the order Definition, Key facts, Rules, Worked example, Common errors, Mnemonic. Mnemonics carry the 🧠 marker and are decoded straight after the trigger; all are collected at the end. Formulas are plain text (x^2 = x squared, sqrt = square root).

> ⚠️ Unverified — UBSE's Constructions chapter is listed in the syllabus table; the NCERT rationalised Class 10 book has dropped it. The notes give the standard NCERT construction procedures; check the HS Mathematics 2026-27 PDF for whether Constructions is examined.

---

## Unit 1 — Number Systems (6 marks)

### 1.1 Real Numbers

#### 1.1.1 Euclid's division lemma

**Definition.** **Euclid's division lemma**: for positive integers a and b there exist unique integers q and r with a = bq + r, 0 <= r < b.

**Key facts**
1. q is the quotient and r the remainder; r is always smaller than b.
2. The lemma underlies **Euclid's division algorithm**, which finds HCF(a, b).
3. Every positive integer is of the form 2q or 2q+1; every odd integer is 4q+1 or 4q+3; squares of integers are 3m or 3m+1.

**Rules.** Algorithm: divide the larger by the smaller; if remainder is 0 the divisor is the HCF, else divide the divisor by the remainder; repeat.

**Worked example.** HCF of 455 and 42: 455 = 42 x 10 + 35; 42 = 35 x 1 + 7; 35 = 7 x 5 + 0. HCF = 7.

**Common errors**
- Dividing the smaller by the larger in the first step.
- Giving the last remainder (0) instead of the last divisor as the HCF.
- Writing a remainder equal to or larger than the divisor.

> **🧠 Mnemonic — Euclid's lemma form**
> **a = bq + r (Dividend = Divisor x Quotient + Remainder)**
> a — dividend (the big number)
> b — divisor
> q — quotient
> r — remainder, always less than b
> *Why it sticks:* the school long-division check "dividend equals divisor times quotient plus remainder".

#### 1.1.2 The Fundamental Theorem of Arithmetic

**Definition.** Every composite number can be expressed (factorised) as a product of primes, and this factorisation is unique apart from the order of the prime factors.

**Key facts**
1. 1 is neither prime nor composite; 2 is the only even prime.
2. HCF(a, b) x LCM(a, b) = a x b (two numbers only).
3. HCF takes the smallest power of each common prime; LCM the greatest power of every prime present.
4. 4^n or 6^n can never end in 0 unless 5 is a factor (4^n has only prime 2; 6^n only 2 and 3).

**Worked example.** 96 = 2^5 x 3; 404 = 2^2 x 101. HCF = 2^2 = 4; LCM = 2^5 x 3 x 101 = 9696. Check 4 x 9696 = 38784 = 96 x 404.

**Common errors**
- Applying HCF x LCM = product to three numbers.
- Swapping lowest/highest power rule.
- Treating 1 as prime.

> **🧠 Mnemonic — HCF vs LCM powers**
> **HCF-LOW, LCM-HIGH**
> H — HCF: lowest power of the common primes
> L — LCM: largest power of all primes
> *Why it sticks:* HCF is the humble (small) one, LCM the large one.

#### 1.1.3 Proofs of irrationality of sqrt2, sqrt3, sqrt5

**Definition.** An **irrational number** cannot be written as p/q (q not 0, p, q integers). Its decimal is non-terminating and non-repeating.

**Key facts**
1. Theorem: if prime p divides a^2, then p divides a.
2. sqrt(p) is irrational for every prime p.
3. Rational + irrational, rational x irrational (non-zero rational) are irrational, e.g. 3 + 2 sqrt5.
4. Sum of two irrationals can be rational: sqrt2 + (-sqrt2) = 0.

**Rules (proof by contradiction).** Assume sqrt(p) = a/b with a, b co-prime. Then p b^2 = a^2, so p | a; put a = pc; then b^2 = p c^2, so p | b. Both divisible by p contradicts co-primality.

**Worked example.** Prove 5 - sqrt3 irrational. If 5 - sqrt3 = r (rational) then sqrt3 = 5 - r is rational, contradicting the irrationality of sqrt3.

**Common errors**
- Forgetting to state "a and b are co-prime".
- Stopping after p | a.
- Applying the template to sqrt4 (4 is not prime).

> **🧠 Mnemonic — steps of the irrationality proof**
> **A-S-D-C**
> A — Assume sqrt(p) = a/b, co-prime
> S — Square: p b^2 = a^2
> D — p Divides a, then p divides b
> C — Contradiction with co-prime
> *Why it sticks:* same four beats every time.

#### 1.1.4 Decimal expansions of rational numbers

**Definition.** A rational number p/q (lowest terms) has either a **terminating** or a **non-terminating repeating** decimal expansion.

**Key facts**
1. p/q terminates exactly when the prime factorisation of q is 2^m x 5^n (m, n >= 0).
2. Otherwise it is non-terminating repeating.
3. The number of decimal places in a terminating expansion is max(m, n).

**Rules.** Reduce to lowest terms first, then inspect q.

**Worked example.** 13/3125: 3125 = 5^5, so it terminates after 5 decimal places. 17/6: 6 = 2 x 3, factor 3 present, so non-terminating repeating.

**Common errors**
- Testing q before reducing (e.g. 21/35 reduces to 3/5, which terminates).
- Saying a factor of 3 or 7 in the numerator matters (only the denominator does).

> **🧠 Mnemonic — terminating decimals**
> **"2 and 5 only, else it will not stop"**
> 2 — denominator may contain 2s
> 5 — and 5s
> only — nothing else, in lowest terms
> *Why it sticks:* 2 x 5 = 10, the base of our decimals.

---

## Unit 2 — Algebra (20 marks)

### 2.1 Polynomials

#### 2.1.1 Zeroes of a polynomial and relationship with coefficients

**Definition.** A **zero** of p(x) is a number k with p(k) = 0. Geometrically it is where the graph y = p(x) cuts the x-axis. Degree = highest power of x.

**Key facts**
1. A polynomial of degree n has at most n zeroes: linear 1, quadratic 2, cubic 3.
2. A quadratic graph is a parabola (upward if a > 0, downward if a < 0).
3. A parabola may cut the x-axis at 2 points, touch at 1, or miss it (no real zeroes).

**Rules.** Quadratic ax^2 + bx + c, zeroes alpha, beta: alpha + beta = -b/a; alpha beta = c/a. Quadratic from zeroes: x^2 - (sum)x + (product). Cubic ax^3 + bx^2 + cx + d: sum = -b/a, sum of pair products = c/a, product = -d/a.

**Worked example.** 6x^2 - 7x - 3 = (3x+1)(2x-3); zeroes -1/3 and 3/2. Sum 7/6 = -(-7)/6; product -1/2 = -3/6. Verified.

**Common errors**
- Sign slip: sum is -b/a, not b/a.
- Not writing in standard form first.
- Using x^2 + (sum)x + product.

> **🧠 Mnemonic — sum and product of zeroes**
> **"Sum = minus b over a; Product = c over a"**
> S — Sum of zeroes = -b/a
> P — Product = c/a
> *Why it sticks:* b gets a minus because it is the middle child who always argues "no".

#### 2.1.2 Division algorithm for polynomials

**Definition.** For polynomials p(x) and g(x) (g not zero): p(x) = g(x) q(x) + r(x), where r(x) = 0 or deg r < deg g.

**Key facts**
1. If r(x) = 0, g(x) is a factor of p(x).
2. Used to find the remaining zeroes when one zero or factor is known.
3. Terms must be arranged in descending powers, with missing powers shown as 0.

**Worked example.** Divide x^3 - 3x^2 + 5x - 3 by x^2 - 2. x gives x^3 - 2x; remainder -3x^2 + 7x - 3; -3 gives -3x^2 + 6; remainder 7x - 9. So quotient x - 3, remainder 7x - 9.

**Common errors**
- Not leaving gaps for missing powers.
- Subtracting without changing all signs.
- Stopping while deg r >= deg g.

> **🧠 Mnemonic — polynomial long-division cycle**
> **DMSB**
> D — Divide leading terms
> M — Multiply the divisor by that quotient term
> S — Subtract (change signs)
> B — Bring down the next term
> *Why it sticks:* same as numeric long division: "Does McDonald's Sell Burgers".

### 2.2 Pair of Linear Equations in Two Variables

#### 2.2.1 Graphical solution and conditions for consistency

**Definition.** A pair a1x + b1y + c1 = 0, a2x + b2y + c2 = 0 is **consistent** if it has at least one solution, **inconsistent** if none.

**Key facts**
1. a1/a2 != b1/b2: unique solution, lines intersect, consistent.
2. a1/a2 = b1/b2 = c1/c2: infinitely many, coincident lines, consistent (dependent).
3. a1/a2 = b1/b2 != c1/c2: no solution, parallel lines, inconsistent.

**Worked example.** 2x + 3y = 7 and 6x + 9y = 21: ratios 2/6 = 3/9 = 7/21 = 1/3, so coincident, infinitely many solutions. Find k for no solution in x + 2y = 3, 2x + ky = 7: 1/2 = 2/k != 3/7 gives k = 4.

**Common errors**
- Comparing a1/b1 with a2/b2.
- Forgetting the c-ratio check separating coincident and parallel.
- Plotting too few or inaccurate points.

> **🧠 Mnemonic — three cases of a linear pair**
> **"I-C-P": Intersect, Coincide, Parallel**
> I — a1/a2 != b1/b2: Intersect, one solution
> C — all three ratios equal: Coincide, infinite
> P — first two equal, third differs: Parallel, none
> *Why it sticks:* ratio equalities increase from none, to two, to three.

#### 2.2.2 Algebraic methods — substitution, elimination, cross-multiplication

**Definition.** Methods of solving the pair exactly.

**Key facts**
1. Substitution: express one variable from one equation, put it in the other.
2. Elimination: make coefficients of one variable equal, add or subtract.
3. Cross-multiplication: x/(b1c2 - b2c1) = y/(c1a2 - c2a1) = 1/(a1b2 - a2b1).
4. Word problems: define variables, form two equations, solve, state the answer with units.

**Worked example.** 2x + 3y = 11, 2x - 4y = -24. Subtract: 7y = 35, y = 5; then 2x = 11 - 15 = -4, x = -2. Check in the second: -4 - 20 = -24.

**Common errors**
- Sign errors on subtracting equations.
- Finding only one variable.
- Not verifying the answer.
- Forming word equations without defining variables.

> **🧠 Mnemonic — cross-multiplication pattern**
> **"x over (b1c2 - b2c1)"**
> x — numerator pairs b with c
> y — pairs c with a
> 1 — denominator pairs a with b
> *Why it sticks:* the variable skipped each time determines the pair: x skips a, y skips b, constant skips c.

### 2.3 Quadratic Equations

#### 2.3.1 Standard form and solution by factorisation

**Definition.** A **quadratic equation** is ax^2 + bx + c = 0, a not 0. Roots are values satisfying it.

**Key facts**
1. At most two roots.
2. Factorisation: split b into two numbers whose product is ac and sum b.
3. Zero-product rule: if PQ = 0 then P = 0 or Q = 0.

**Worked example.** 2x^2 - 5x + 3 = 0: ac = 6, split -5 into -2 and -3: 2x^2 - 2x - 3x + 3 = 2x(x-1) - 3(x-1) = (2x-3)(x-1), roots 3/2 and 1.

**Common errors**
- Dividing both sides by x and losing a root.
- Not rearranging to = 0 first.
- Wrong sign when splitting.

> **🧠 Mnemonic — splitting the middle term**
> **"Product ac, Sum b"**
> P — numbers multiply to a x c
> S — numbers add to b
> *Why it sticks:* the two numbers must match both the outer (ac) and the middle (b).

#### 2.3.2 Quadratic formula

**Definition.** Roots of ax^2 + bx + c = 0 are x = (-b +/- sqrt(b^2 - 4ac)) / 2a, valid when b^2 - 4ac >= 0.

**Key facts**
1. Derived by completing the square.
2. Sum of roots = -b/a, product = c/a (same as polynomial zeroes).
3. Works for every quadratic, even when it does not factorise.

**Worked example.** x^2 - 4x + 1 = 0: D = 16 - 4 = 12; x = (4 +/- 2 sqrt3)/2 = 2 +/- sqrt3.

**Common errors**
- Forgetting the minus sign of -b when b is negative (-(-4) = +4).
- Dividing only part of the numerator by 2a.
- Square-rooting only b^2 or only 4ac.

> **🧠 Mnemonic — quadratic formula song**
> **"x equals minus b, plus or minus the square root of b squared minus four a c, all over two a"**
> Sung to "Pop Goes the Weasel".
> *Why it sticks:* a tune keeps the order of symbols fixed.

#### 2.3.3 Nature of roots via the discriminant

**Definition.** The **discriminant** D = b^2 - 4ac decides the nature of roots.

**Key facts**
1. D > 0: two distinct real roots.
2. D = 0: two equal real roots, x = -b/2a.
3. D < 0: no real roots.

**Worked example.** Find k for equal roots of kx(x - 2) + 6 = 0, i.e. kx^2 - 2kx + 6 = 0: D = 4k^2 - 24k = 0, k(k - 6) = 0, k = 6 (k = 0 rejected since not quadratic).

**Common errors**
- Accepting k = 0 when the equation must stay quadratic.
- Using D >= 0 for "distinct" roots.
- Computing D before standard form.

> **🧠 Mnemonic — discriminant cases**
> **"Positive: two; Zero: one; Negative: none"**
> D > 0 — two real roots
> D = 0 — one repeated root
> D < 0 — none (real)
> *Why it sticks:* the number of roots is the count 2, 1, 0 in order.

### 2.4 Arithmetic Progressions

#### 2.4.1 nth term of an AP

**Definition.** An **AP** is a list where each term after the first is obtained by adding a fixed **common difference** d.

**Key facts**
1. General AP: a, a+d, a+2d, ...
2. d = a(n+1) - a(n), may be positive, negative or zero.
3. Three numbers a-d, a, a+d and four numbers a-3d, a-d, a+d, a+3d simplify problems.

**Rules.** a_n = a + (n-1)d.

**Worked example.** Which term of 3, 8, 13, ... is 78? 78 = 3 + (n-1)5, n - 1 = 15, n = 16.

**Common errors**
- Using n d instead of (n-1) d.
- Computing d as first minus second.
- Accepting a non-integer n as a term position.

> **🧠 Mnemonic — nth term**
> **"a plus (n minus 1) d"**
> a — first term
> (n-1) — steps taken after the first
> d — step size
> *Why it sticks:* to reach the 5th stair you climb only 4 steps.

#### 2.4.2 Sum of the first n terms

**Definition.** S_n is the sum of the first n terms of an AP.

**Key facts**
1. S_n = n/2 [2a + (n-1)d].
2. S_n = n/2 (a + l), where l is the last term.
3. a_n = S_n - S_(n-1).

**Worked example.** Sum of the first 20 terms of 3, 8, 13, ...: S = 10 [6 + 19 x 5] = 10 x 101 = 1010.

**Common errors**
- Using l as a term not equal to the actual last term.
- Mixing up which formula needs l.
- Forgetting n/2 factor.

> **🧠 Mnemonic — AP sum**
> **"Half n times first plus last"**
> n/2 — half the number of terms
> a + l — first plus last
> *Why it sticks:* Gauss's trick of pairing 1+100, 2+99, ...

---

## Unit 3 — Coordinate Geometry (6 marks)

### 3.1 Coordinate Geometry

#### 3.1.1 Distance formula

**Definition.** Distance between P(x1, y1) and Q(x2, y2) is PQ = sqrt((x2-x1)^2 + (y2-y1)^2).

**Key facts**
1. Distance of P(x, y) from origin is sqrt(x^2 + y^2).
2. Used to prove collinearity (AB + BC = AC), isosceles, equilateral, right-angled triangles and parallelograms/rectangles/squares.
3. Equidistant point on an axis: set the unknown coordinate, equate distances.

**Worked example.** Distance between (2, 3) and (4, 1) = sqrt(4 + 4) = 2 sqrt2.

**Common errors**
- Forgetting the square root.
- Subtracting inconsistently (x2 - x1 with y1 - y2 is fine, since squared, but not mixed with additions).
- Not squaring negative differences correctly.

> **🧠 Mnemonic — distance formula**
> **Pythagoras in disguise**
> dx — horizontal leg
> dy — vertical leg
> d — hypotenuse
> *Why it sticks:* join two points, drop a right-angled triangle.

#### 3.1.2 Section formula (internal division)

**Definition.** Point P dividing A(x1, y1), B(x2, y2) internally in ratio m:n is P = ((m x2 + n x1)/(m+n), (m y2 + n y1)/(m+n)).

**Key facts**
1. Midpoint: m = n gives ((x1+x2)/2, (y1+y2)/2).
2. Centroid of a triangle = ((x1+x2+x3)/3, (y1+y2+y3)/3).
3. To find the ratio in which an axis divides AB, put x (or y) equal to 0.

**Worked example.** Point dividing (4, -3) and (8, 5) in ratio 3:1: x = (3x8 + 1x4)/4 = 7; y = (3x5 + 1x(-3))/4 = 3. P = (7, 3).

**Common errors**
- Crossing the multipliers (m with x1).
- Dividing by m or n alone.
- Ratio order reversed.

> **🧠 Mnemonic — section formula crossing**
> **"m goes with the far point"**
> m — multiplies x2, the second point's coordinate
> n — multiplies x1, the first point's coordinate
> *Why it sticks:* the nearer the ratio weight to B, the closer P is to B.

#### 3.1.3 Area of a triangle from coordinates

**Definition.** Area = 1/2 | x1(y2 - y3) + x2(y3 - y1) + x3(y1 - y2) |.

**Key facts**
1. Area = 0 means the three points are collinear.
2. For a quadrilateral, split into two triangles.
3. The modulus makes the area positive.

**Worked example.** (1, -1), (-4, 6), (-3, -5): 1/2 |1(6+5) + (-4)(-5+1) + (-3)(-1-6)| = 1/2 |11 + 16 + 21| = 24.

**Common errors**
- Dropping the modulus.
- Mis-signing in (y2 - y3) terms.
- Forgetting the 1/2.

> **🧠 Mnemonic — area of triangle cyclic pattern**
> **x1 (y2-y3), then rotate**
> x1 — pairs with y2 minus y3
> x2 — pairs with y3 minus y1
> x3 — pairs with y1 minus y2
> *Why it sticks:* the subscripts march 1-2-3, 2-3-1, 3-1-2.

---

## Unit 4 — Geometry (15 marks)

### 4.1 Triangles

#### 4.1.1 Similarity of triangles and criteria

**Definition.** Two triangles are **similar** if corresponding angles are equal and corresponding sides are in the same ratio.

**Key facts**
1. AAA (or AA): two equal angles suffice.
2. SSS: all three sides proportional.
3. SAS: one equal angle with the including sides proportional.
4. All congruent figures are similar; not all similar figures are congruent.

**Worked example.** In triangles ABC and PQR, AB/PQ = BC/QR = CA/RP = 1/2, so by SSS the triangles are similar.

**Common errors**
- Matching the wrong vertices (order of letters matters).
- Using SSA as a criterion (invalid).
- Using SAS with a non-included angle.

> **🧠 Mnemonic — similarity criteria**
> **AA, SSS, SAS — "A Sad Sam"**
> AA — two angles equal
> SSS — three sides proportional
> SAS — two sides proportional with included angle
> *Why it sticks:* three short codes; ASA/AAS/RHS belong to congruence.

#### 4.1.2 Basic Proportionality (Thales) Theorem

**Definition.** If a line is drawn parallel to one side of a triangle intersecting the other two sides, it divides them in the same ratio.

**Key facts**
1. In triangle ABC with DE parallel to BC: AD/DB = AE/EC.
2. Converse: if a line divides two sides in the same ratio, it is parallel to the third side.
3. The internal bisector of an angle divides the opposite side in the ratio of the adjacent sides.

**Worked example.** AD = 4, DB = 6, AE = 6; DE parallel to BC. Then 4/6 = 6/EC, so EC = 9.

**Common errors**
- Writing AD/AB = AE/EC (mixing part and whole).
- Applying the theorem without checking parallelism.
- Inverting one ratio.

> **🧠 Mnemonic — Thales ratio**
> **"Top over bottom, both sides"**
> top — AD over DB on one side
> bottom — AE over EC on the other
> *Why it sticks:* same (upper part)/(lower part) on each arm.

#### 4.1.3 Areas of similar triangles

**Definition.** The ratio of areas of two similar triangles equals the square of the ratio of their corresponding sides.

**Key facts**
1. ar(ABC)/ar(PQR) = (AB/PQ)^2 = (BC/QR)^2 = (CA/RP)^2.
2. Also equals the square of ratio of corresponding altitudes or medians.

**Worked example.** Sides 4 cm and 6 cm give area ratio 16:36 = 4:9.

**Common errors**
- Forgetting to square the ratio.
- Using the side ratio as area ratio.

> **🧠 Mnemonic — area ratio**
> **"Area = side squared"**
> S^2 — areas scale as the square of sides
> *Why it sticks:* doubling a side makes four times the area.

#### 4.1.4 Pythagoras theorem and its converse

**Definition.** In a right triangle the square of the hypotenuse equals the sum of the squares of the other two sides. Converse: if h^2 = a^2 + b^2 the triangle is right-angled.

**Key facts**
1. Common triples: (3, 4, 5), (5, 12, 13), (8, 15, 17), (7, 24, 25).
2. Used to prove relations in rhombus, rectangle, equilateral triangle (height = sqrt3/2 x side).
3. Proof uses similarity via the altitude to the hypotenuse.

**Worked example.** Ladder 10 m reaches 8 m up a wall; foot is sqrt(100 - 64) = 6 m away.

**Common errors**
- Treating a side as hypotenuse.
- Testing the converse with the wrong largest side.

> **🧠 Mnemonic — Pythagorean triples**
> **"3-4-5, 5-12-13, 8-15-17, 7-24-25"**
> Odd lengths (3, 5, 7) give the sets: 5-12-13 and 7-24-25 follow the pattern n, (n^2-1)/2, (n^2+1)/2.
> *Why it sticks:* hypotenuse is always one more than the long leg in the odd-n family.

### 4.2 Circles

#### 4.2.1 Tangent to a circle and the tangent-radius property

**Definition.** A **tangent** is a line touching a circle at exactly one point (the point of contact); a secant meets it at two.

**Key facts**
1. The tangent at any point is perpendicular to the radius through the point of contact.
2. Only one tangent at a point on the circle.
3. The perpendicular to a tangent at the point of contact passes through the centre.

**Worked example.** Tangent PQ at P, OQ = 25, radius 7. Then PQ = sqrt(625 - 49) = 24.

**Common errors**
- Assuming the radius is not at right angles.
- Using Pythagoras with the radius as hypotenuse.

> **🧠 Mnemonic — tangent geometry**
> **"Radius meets tangent at 90"**
> R — radius
> T — tangent
> 90 — right angle at contact
> *Why it sticks:* a ball rests on the floor at one point, straight down to the centre.

#### 4.2.2 Number of tangents from a point

**Definition.** The lengths of the two tangents drawn from an external point to a circle are equal.

**Key facts**
1. From a point inside: 0 tangents; on the circle: 1; outside: 2.
2. The two tangents are equally inclined to the line joining the point to the centre.
3. For a circle inscribed in a quadrilateral, AB + CD = AD + BC.

**Worked example.** PA = PB = 12 and angle APB = 60 degrees: triangle PAB equilateral, AB = 12.

**Common errors**
- Stating 2 tangents from an interior point.
- Forgetting the equal-length result in proofs.

> **🧠 Mnemonic — tangent count**
> **"In 0, On 1, Out 2"**
> In — inside the circle: none
> On — on the circle: one
> Out — outside: two
> *Why it sticks:* the counts rise 0, 1, 2 as you move outward.

### 4.3 Constructions

#### 4.3.1 Division of a line segment in a given ratio

**Definition.** Dividing AB internally in m:n using equal arcs on a ray.

**Key facts**
1. Draw ray AX at an acute angle; mark m+n equal points A1, A2, ...
2. Join A(m+n) to B; draw a line through Am parallel to it meeting AB at P.
3. Justified by the Basic Proportionality Theorem.

**Worked example.** For 3:2 mark 5 points, join A5 to B, draw parallel from A3.

**Common errors**
- Marking m and n points but not m+n total.
- Not drawing parallel by copying equal angles.

> **🧠 Mnemonic — ratio construction**
> **"Mark m plus n, join the last, copy at m"**
> M — mark m+n points
> J — join last point to B
> C — copy angle (parallel) at Am
> *Why it sticks:* three actions in order.

#### 4.3.2 Construction of a triangle similar to a given triangle

**Definition.** Make triangle with sides in scale factor m/n to the given triangle.

**Key facts**
1. Scale < 1: divide the base into n equal parts, take m; scale > 1: extend the ray to m parts.
2. Use parallel lines (equal angles) from base ends.

**Worked example.** For scale 3/4: draw ray BX, mark 4 points, join B4 to C, draw B3C' parallel to B4C, then C'A' parallel to CA.

**Common errors**
- Choosing the wrong point (m vs n) for scale less/greater than 1.
- Inaccurate copying of angles.

> **🧠 Mnemonic — scale factor choice**
> **"Smaller: join n, parallel from m; Bigger: join n, extend to m"**
> n — denominator points are joined
> m — numerator point gives the new base
> *Why it sticks:* the numerator always sets the new size.

#### 4.3.3 Construction of tangents to a circle

**Definition.** Constructing tangents from an external point P to a circle with centre O.

**Key facts**
1. Join OP, bisect to M; with M as centre and MO as radius, draw an arc cutting the circle at A and B.
2. PA and PB are tangents (angle in a semicircle is 90 degrees).
3. Tangent length = sqrt(OP^2 - r^2).

**Worked example.** Circle r = 3 cm, OP = 7 cm: each tangent is sqrt(49 - 9) = sqrt40 cm.

**Common errors**
- Drawing arc with the wrong radius.
- Not bisecting OP accurately.

> **🧠 Mnemonic — tangent construction**
> **"Join, Bisect, Circle, Join"**
> Join — OP
> Bisect — find M
> Circle — draw circle on OP as diameter
> Join — P to intersection points
> *Why it sticks:* a semicircle angle is 90 degrees.

---

## Unit 5 — Trigonometry (12 marks)

### 5.1 Introduction to Trigonometry

#### 5.1.1 Trigonometric ratios of an acute angle

**Definition.** In right triangle ABC (right angle at B), for angle A: sin A = opposite/hypotenuse, cos A = adjacent/hypotenuse, tan A = opposite/adjacent; cosec, sec, cot are reciprocals.

**Key facts**
1. tan A = sin A / cos A; cot A = cos A / sin A.
2. Ratios depend only on the angle, not triangle size.
3. 0 <= sin A, cos A <= 1; sec and cosec >= 1.

**Worked example.** If tan A = 4/3: hypotenuse 5, sin A = 4/5, cos A = 3/5, sec A = 5/3.

**Common errors**
- Choosing opposite/adjacent from the wrong angle.
- Treating sin A as sin x A.

> **🧠 Mnemonic — trig ratios**
> **SOH-CAH-TOA**
> SOH — Sin = Opposite / Hypotenuse
> CAH — Cos = Adjacent / Hypotenuse
> TOA — Tan = Opposite / Adjacent
> *Why it sticks:* standard chant, sounds like a word.

#### 5.1.2 Ratios of 0, 30, 45, 60, 90 degrees

**Definition.** Standard values.

**Key facts**
| angle | 0 | 30 | 45 | 60 | 90 |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | 1/sqrt2 | sqrt3/2 | 1 |
| cos | 1 | sqrt3/2 | 1/sqrt2 | 1/2 | 0 |
| tan | 0 | 1/sqrt3 | 1 | sqrt3 | not defined |

**Worked example.** sin 30 cos 60 + cos 30 sin 60 = 1/4 + 3/4 = 1.

**Common errors**
- Swapping sin and cos rows.
- Saying tan 90 = infinity as a number.

> **🧠 Mnemonic — sine values**
> **0, 1, 2, 3, 4 under root over 2**
> sin 0, 30, 45, 60, 90 = sqrt(0)/2, sqrt(1)/2, sqrt(2)/2, sqrt(3)/2, sqrt(4)/2
> cos is the same list reversed
> *Why it sticks:* count 0 to 4, then reverse for cos.

#### 5.1.3 Complementary angles

**Definition.** Angles A and 90 - A are complementary.

**Key facts**
1. sin(90 - A) = cos A; cos(90 - A) = sin A.
2. tan(90 - A) = cot A; cot(90 - A) = tan A.
3. sec(90 - A) = cosec A; cosec(90 - A) = sec A.

**Worked example.** sin 67 + cos 75 = cos 23 + sin 15.

**Common errors**
- Using (180 - A) instead of (90 - A).
- Not converting co-function when changing.

> **🧠 Mnemonic — co-functions**
> **"Co goes to non-Co"**
> sin <-> cos
> tan <-> cot
> sec <-> cosec
> *Why it sticks:* each pair differs by the prefix "co".

### 5.2 Trigonometric Identities

#### 5.2.1 Proof and application of the standard identities

**Definition.** Identities true for every angle for which the ratios are defined.

**Key facts**
1. sin^2 A + cos^2 A = 1.
2. 1 + tan^2 A = sec^2 A.
3. 1 + cot^2 A = cosec^2 A.
4. Derived by dividing the first by cos^2 A or sin^2 A.

**Worked example.** Prove (1 + tan^2 A)(1 - sin A)(1 + sin A) = 1. LHS = sec^2 A (1 - sin^2 A) = sec^2 A cos^2 A = 1.

**Common errors**
- Cancelling terms across a plus sign.
- Writing sin^2 A as sin A^2 incorrectly.
- Proving by working on both sides together.

> **🧠 Mnemonic — three identities**
> **"Sin-Cos-One, Tan-Sec, Cot-Cosec"**
> 1 — sin^2 + cos^2 = 1
> 2 — 1 + tan^2 = sec^2
> 3 — 1 + cot^2 = cosec^2
> *Why it sticks:* the "1 +" sits with tan and cot, not with sec/cosec.

### 5.3 Heights and Distances

#### 5.3.1 Angles of elevation and depression (30, 45, 60 only)

**Definition.** The **angle of elevation** is the angle above the horizontal when looking up; **depression** is below it when looking down.

**Key facts**
1. Angle of depression from top = angle of elevation from bottom (alternate angles).
2. Draw the figure, mark right triangles, pick tan (or sin/cos) linking height, distance.
3. Use sqrt3 = 1.732 if asked.

**Worked example.** Tower seen at 60 degrees from 30 m away: height = 30 tan 60 = 30 sqrt3 = 51.96 m.

**Common errors**
- Measuring depression from the vertical.
- Confusing observer eye level with ground.
- Using sin when tan is correct.

> **🧠 Mnemonic — which ratio**
> **"Height and distance: use TAN"**
> Opposite = height, adjacent = ground distance, so tan connects them.
> *Why it sticks:* most problems give ground distance and need the height.

---

## Unit 6 — Mensuration (10 marks)

### 6.1 Areas Related to Circles

#### 6.1.1 Area of a circle, perimeter and area of plane figures

**Definition.** Circumference = 2 pi r; area = pi r^2.

**Key facts**
1. pi = 22/7 or 3.14 as instructed.
2. Area of ring = pi (R^2 - r^2).
3. Wheel revolutions = distance / circumference.

**Worked example.** Circle circumference 44 cm: r = 7 cm, area = 154 cm^2.

**Common errors**
- Mixing up 2 pi r and pi r^2.
- Using diameter as radius.

> **🧠 Mnemonic — circle formulas**
> **"Round is 2 pi r; Area is pi r squared"**
> *Why it sticks:* "Apple pies are squared" (area, pi, r squared), "Cherry pie is too tasty" (circumference 2 pi r).

#### 6.1.2 Areas of sectors and segments

**Definition.** A **sector** is the region between two radii and arc; a **segment** is the region between a chord and its arc.

**Key facts**
1. Sector area = (theta/360) x pi r^2; arc length = (theta/360) x 2 pi r.
2. Segment area = sector area - triangle area (minor segment).
3. Triangle area = 1/2 r^2 sin theta, for right angle theta = 90 use 1/2 r^2.

**Worked example.** r = 14, theta = 60: sector = (1/6) x 22/7 x 196 = 102.67 cm^2.

**Common errors**
- Subtracting the triangle from the wrong sector.
- Using theta/180.

> **🧠 Mnemonic — sector fraction**
> **"Angle over 360"**
> Fraction of the circle = theta/360 applies to area, arc and perimeter parts.
> *Why it sticks:* a pizza slice is a fraction of the whole.

### 6.2 Surface Areas and Volumes

#### 6.2.1 Combinations of solids (cube, cuboid, sphere, hemisphere, cylinder, cone)

**Definition.** Solids joined together; surface area counts only exposed surfaces.

**Key facts**
1. Cuboid: TSA 2(lb+bh+hl), V = lbh. Cube: 6a^2, a^3.
2. Cylinder: CSA 2 pi r h, TSA 2 pi r(r+h), V pi r^2 h.
3. Cone: CSA pi r l (l = sqrt(r^2+h^2)), V 1/3 pi r^2 h.
4. Sphere: 4 pi r^2, V 4/3 pi r^3. Hemisphere: CSA 2 pi r^2, TSA 3 pi r^2, V 2/3 pi r^3.

**Worked example.** A solid is a cone (r = 3, h = 4) on a hemisphere (r = 3). Slant height l = sqrt(9+16) = 5. CSA = pi r l + 2 pi r^2 = pi x 3 x 5 + 2 pi x 9 = 33 pi cm^2. Volume = 1/3 pi x 9 x 4 + 2/3 pi x 27 = 12 pi + 18 pi = 30 pi cm^3.

**Common errors**
- Adding the faces where solids are joined.
- Using h for slant height.

> **🧠 Mnemonic — volume family**
> **"Cone is a third of cylinder; hemisphere is two-thirds of cylinder's r-cubed form"**
> Cone = 1/3 pi r^2 h
> Hemisphere = 2/3 pi r^3
> Sphere = 4/3 pi r^3
> *Why it sticks:* 1/3, 2/3, 4/3 rise in steps.

#### 6.2.2 Frustum of a cone

**Definition.** The portion left when a smaller cone is cut off by a plane parallel to the base.

**Key facts**
1. V = pi h/3 (r1^2 + r2^2 + r1 r2).
2. CSA = pi (r1 + r2) l; TSA = CSA + pi r1^2 + pi r2^2.
3. l = sqrt(h^2 + (r1 - r2)^2).

**Worked example.** r1 = 8, r2 = 2, h = 8: V = pi x 8/3 x (64+4+16) = 224 pi.

**Common errors**
- Using h in place of l for CSA.
- Forgetting l = sqrt(h^2 + (r1 - r2)^2).

> **🧠 Mnemonic — frustum volume**
> **"h over 3, square, square, product"**
> r1^2 + r2^2 + r1 r2 inside the bracket.
> *Why it sticks:* a cone minus a cone; the product term links the radii.

#### 6.2.3 Conversion of one solid into another

**Definition.** Melting and recasting does not change volume.

**Key facts**
1. Volume of old shape(s) = volume of new shape(s).
2. Number of items = total volume / volume of each.
3. Water flow: volume = cross-section area x speed x time.

**Worked example.** Sphere r = 6 recast into cones r = 3, h = 4: n = (4/3 pi 216)/(1/3 pi 9 x 4) = 288/12 = 24.

**Common errors**
- Equating surface areas.
- Different units for lengths.

> **🧠 Mnemonic — recasting rule**
> **"Shape changes, volume stays"**
> *Why it sticks:* melting a candle does not change the amount of wax.

---

## Unit 7 — Statistics & Probability (11 marks)

### 7.1 Statistics

#### 7.1.1 Mean, median and mode of grouped data

**Definition.** Averages of grouped (class-interval) data.

**Key facts**
1. Mean (direct) = sum(f x) / sum f; assumed mean = a + sum(f d)/sum f; step-deviation = a + h x sum(f u)/sum f, u = (x-a)/h.
2. Median = l + [(n/2 - cf)/f] x h.
3. Mode = l + [(f1 - f0)/(2 f1 - f0 - f2)] x h.
4. Empirical relation: 3 Median = Mode + 2 Mean.

**Worked example.** Frequencies 5, 8, 12, 5 in classes 0-10..30-40 (n = 30): median class 20-30 (cf before = 13, f = 12): median = 20 + (15-13)/12 x 10 = 21.67.

**Common errors**
- Using unequal class sizes in mode/median.
- Not converting to continuous (exclusive) classes.
- Using the wrong cf.

> **🧠 Mnemonic — empirical relation**
> **"3 Median = Mode + 2 Mean"**
> Mode = 3 Median - 2 Mean
> *Why it sticks:* "Median thrice, Mean twice, Mode the difference".

#### 7.1.2 Cumulative frequency graphs (ogives)

**Definition.** Graph of cumulative frequency against class boundary.

**Key facts**
1. Less-than ogive: plot upper limits against cumulative frequency (rising).
2. More-than ogive: plot lower limits (falling).
3. Their intersection abscissa gives the median.

**Worked example.** Plot (10,5), (20,13), (30,25), (40,30); read n/2 = 15 to find median near 21.7.

**Common errors**
- Plotting against class marks.
- Joining with straight edges rather than a smooth curve.

> **🧠 Mnemonic — ogive types**
> **"Less-than: Upper; More-than: Lower"**
> Less-than uses upper limits; more-than uses lower limits.
> *Why it sticks:* "Less goes Up".

### 7.2 Probability

#### 7.2.1 Classical definition and simple problems on a single event

**Definition.** P(E) = number of favourable outcomes / total number of equally likely outcomes.

**Key facts**
1. 0 <= P(E) <= 1; P(sure event) = 1; P(impossible) = 0.
2. P(E) + P(not E) = 1.
3. Cards: 52, 26 red, 4 suits of 13, 12 face cards, 4 aces. Dice: 6 faces. Two dice: 36 outcomes. Coins: 2 outcomes.

**Worked example.** Two dice, sum 8: (2,6), (3,5), (4,4), (5,3), (6,2) = 5, so P = 5/36.

**Common errors**
- Writing probability above 1 or negative.
- Counting (2,6) and (6,2) as one.
- Forgetting to list all outcomes first.

> **🧠 Mnemonic — probability formula**
> **"Favourable over Total"**
> F — favourable outcomes on top
> T — total outcomes below
> *Why it sticks:* "Win over all".

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Euclid's lemma form | a = bq + r (Dividend = Divisor x Quotient + Remainder) | a — dividend (the big number) ; b — divisor ; q — quotient ; r — remainder, always less than b ; Why: the school long-division check "dividend equals divisor times quotient plus remainder". |
| 2 | HCF vs LCM powers | HCF-LOW, LCM-HIGH | H — HCF: lowest power of the common primes ; L — LCM: largest power of all primes ; Why: HCF is the humble (small) one, LCM the large one. |
| 3 | steps of the irrationality proof | A-S-D-C | A — Assume sqrt(p) = a/b, co-prime ; S — Square: p b^2 = a^2 ; D — p Divides a, then p divides b ; C — Contradiction with co-prime ; Why: same four beats every time. |
| 4 | terminating decimals | "2 and 5 only, else it will not stop" | 2 — denominator may contain 2s ; 5 — and 5s ; only — nothing else, in lowest terms ; Why: 2 x 5 = 10, the base of our decimals. |
| 5 | sum and product of zeroes | "Sum = minus b over a; Product = c over a" | S — Sum of zeroes = -b/a ; P — Product = c/a ; Why: b gets a minus because it is the middle child who always argues "no". |
| 6 | polynomial long-division cycle | DMSB | D — Divide leading terms ; M — Multiply the divisor by that quotient term ; S — Subtract (change signs) ; B — Bring down the next term ; Why: same as numeric long division: "Does McDonald's Sell Burgers". |
| 7 | three cases of a linear pair | "I-C-P": Intersect, Coincide, Parallel | I — a1/a2 != b1/b2: Intersect, one solution ; C — all three ratios equal: Coincide, infinite ; P — first two equal, third differs: Parallel, none ; Why: ratio equalities increase from none, to two, to three. |
| 8 | cross-multiplication pattern | "x over (b1c2 - b2c1)" | x — numerator pairs b with c ; y — pairs c with a ; 1 — denominator pairs a with b ; Why: the variable skipped each time determines the pair: x skips a, y skips b, constant skips c. |
| 9 | splitting the middle term | "Product ac, Sum b" | P — numbers multiply to a x c ; S — numbers add to b ; Why: the two numbers must match both the outer (ac) and the middle (b). |
| 10 | quadratic formula song | "x equals minus b, plus or minus the square root of b squared minus four a c, all over two a" | Sung to "Pop Goes the Weasel". ; Why: a tune keeps the order of symbols fixed. |
| 11 | discriminant cases | "Positive: two; Zero: one; Negative: none" | D > 0 — two real roots ; D = 0 — one repeated root ; D < 0 — none (real) ; Why: the number of roots is the count 2, 1, 0 in order. |
| 12 | nth term | "a plus (n minus 1) d" | a — first term ; (n-1) — steps taken after the first ; d — step size ; Why: to reach the 5th stair you climb only 4 steps. |
| 13 | AP sum | "Half n times first plus last" | n/2 — half the number of terms ; a + l — first plus last ; Why: Gauss's trick of pairing 1+100, 2+99, ... |
| 14 | distance formula | Pythagoras in disguise | dx — horizontal leg ; dy — vertical leg ; d — hypotenuse ; Why: join two points, drop a right-angled triangle. |
| 15 | section formula crossing | "m goes with the far point" | m — multiplies x2, the second point's coordinate ; n — multiplies x1, the first point's coordinate ; Why: the nearer the ratio weight to B, the closer P is to B. |
| 16 | area of triangle cyclic pattern | x1 (y2-y3), then rotate | x1 — pairs with y2 minus y3 ; x2 — pairs with y3 minus y1 ; x3 — pairs with y1 minus y2 ; Why: the subscripts march 1-2-3, 2-3-1, 3-1-2. |
| 17 | similarity criteria | AA, SSS, SAS — "A Sad Sam" | AA — two angles equal ; SSS — three sides proportional ; SAS — two sides proportional with included angle ; Why: three short codes; ASA/AAS/RHS belong to congruence. |
| 18 | Thales ratio | "Top over bottom, both sides" | top — AD over DB on one side ; bottom — AE over EC on the other ; Why: same (upper part)/(lower part) on each arm. |
| 19 | area ratio | "Area = side squared" | S^2 — areas scale as the square of sides ; Why: doubling a side makes four times the area. |
| 20 | Pythagorean triples | "3-4-5, 5-12-13, 8-15-17, 7-24-25" | Odd lengths (3, 5, 7) give the sets: 5-12-13 and 7-24-25 follow the pattern n, (n^2-1)/2, (n^2+1)/2. ; Why: hypotenuse is always one more than the long leg in the odd-n family. |
| 21 | tangent geometry | "Radius meets tangent at 90" | R — radius ; T — tangent ; 90 — right angle at contact ; Why: a ball rests on the floor at one point, straight down to the centre. |
| 22 | tangent count | "In 0, On 1, Out 2" | In — inside the circle: none ; On — on the circle: one ; Out — outside: two ; Why: the counts rise 0, 1, 2 as you move outward. |
| 23 | ratio construction | "Mark m plus n, join the last, copy at m" | M — mark m+n points ; J — join last point to B ; C — copy angle (parallel) at Am ; Why: three actions in order. |
| 24 | scale factor choice | "Smaller: join n, parallel from m; Bigger: join n, extend to m" | n — denominator points are joined ; m — numerator point gives the new base ; Why: the numerator always sets the new size. |
| 25 | tangent construction | "Join, Bisect, Circle, Join" | Join — OP ; Bisect — find M ; Circle — draw circle on OP as diameter ; Join — P to intersection points ; Why: a semicircle angle is 90 degrees. |
| 26 | trig ratios | SOH-CAH-TOA | SOH — Sin = Opposite / Hypotenuse ; CAH — Cos = Adjacent / Hypotenuse ; TOA — Tan = Opposite / Adjacent ; Why: standard chant, sounds like a word. |
| 27 | sine values | 0, 1, 2, 3, 4 under root over 2 | sin 0, 30, 45, 60, 90 = sqrt(0)/2, sqrt(1)/2, sqrt(2)/2, sqrt(3)/2, sqrt(4)/2 ; cos is the same list reversed ; Why: count 0 to 4, then reverse for cos. |
| 28 | co-functions | "Co goes to non-Co" | sin <-> cos ; tan <-> cot ; sec <-> cosec ; Why: each pair differs by the prefix "co". |
| 29 | three identities | "Sin-Cos-One, Tan-Sec, Cot-Cosec" | 1 — sin^2 + cos^2 = 1 ; 2 — 1 + tan^2 = sec^2 ; 3 — 1 + cot^2 = cosec^2 ; Why: the "1 +" sits with tan and cot, not with sec/cosec. |
| 30 | which ratio | "Height and distance: use TAN" | Opposite = height, adjacent = ground distance, so tan connects them. ; Why: most problems give ground distance and need the height. |
| 31 | circle formulas | "Round is 2 pi r; Area is pi r squared" | Why: "Apple pies are squared" (area, pi, r squared), "Cherry pie is too tasty" (circumference 2 pi r). |
| 32 | sector fraction | "Angle over 360" | Fraction of the circle = theta/360 applies to area, arc and perimeter parts. ; Why: a pizza slice is a fraction of the whole. |
| 33 | volume family | "Cone is a third of cylinder; hemisphere is two-thirds of cylinder's r-cubed form" | Cone = 1/3 pi r^2 h ; Hemisphere = 2/3 pi r^3 ; Sphere = 4/3 pi r^3 ; Why: 1/3, 2/3, 4/3 rise in steps. |
| 34 | frustum volume | "h over 3, square, square, product" | r1^2 + r2^2 + r1 r2 inside the bracket. ; Why: a cone minus a cone; the product term links the radii. |
| 35 | recasting rule | "Shape changes, volume stays" | Why: melting a candle does not change the amount of wax. |
| 36 | empirical relation | "3 Median = Mode + 2 Mean" | Mode = 3 Median - 2 Mean ; Why: "Median thrice, Mean twice, Mode the difference". |
| 37 | ogive types | "Less-than: Upper; More-than: Lower" | Less-than uses upper limits; more-than uses lower limits. ; Why: "Less goes Up". |
| 38 | probability formula | "Favourable over Total" | F — favourable outcomes on top ; T — total outcomes below ; Why: "Win over all". |

---

## Sources
- NCERT, *Mathematics*, Class 10 (rationalised).
- Parent syllabus: `../UK_Class-10.md` §3.1 (HS Mathematics 2026-27, UBSE; weightage from Careers360).
- Constructions chapter flagged Unverified above.
