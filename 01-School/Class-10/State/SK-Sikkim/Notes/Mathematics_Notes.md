---
notes_for: school|SK|Class-10
board: Sikkim State Board (CBSE-adopted)
level: Class 10 (Secondary / Board)
subject: Mathematics
textbook: Mathematics — Textbook for Class X (NCERT, rationalised)
session: 2026-27
mnemonic_count: 19
last_written: 2026-10-08
---

# Sikkim (CBSE-adopted) Class 10 — Mathematics: Complete Study Notes
*Based on the syllabus in `../SK_Class-10.md` · Textbook: NCERT Mathematics Class X (rationalised; no Constructions chapter) · Papers 041 (Standard) and 241 (Basic)*

## How to use these notes
Sikkim adopts the CBSE Class 10 syllabus without state modification, so the content follows CBSE.

Each sub-topic follows the same order: Definition, Key facts, Rules, Worked example, Common errors, Mnemonic. Mnemonics carry the 🧠 marker and are decoded straight after the trigger; all are collected in the Master List at the end. Formulas are in plain text (x^2 means x squared, sqrt means square root).

---

## Unit 1 — Number Systems (Real Numbers)

### 1.1 Fundamental theorem of arithmetic — HCF/LCM

**Definition.** The **Fundamental Theorem of Arithmetic** states that every composite number can be expressed as a product of primes, and this factorisation is unique apart from the order of the prime factors. The **HCF** of two numbers is the largest number dividing both; the **LCM** is the smallest positive number divisible by both.

**Key facts**
1. 1 is neither prime nor composite; 2 is the only even prime.
2. For positive integers a and b: HCF(a, b) × LCM(a, b) = a × b. This holds for two numbers only, not for three.
3. HCF is built from the lowest power of each common prime; LCM from the highest power of every prime present.
4. HCF always divides LCM; the HCF of two co-primes is 1 and their LCM is their product.
5. A number ending in digit 0 (like 4^n) must have both 2 and 5 in its factorisation; this is used to test whether 4^n or 6^n can end in 0.

**Rules**
- Write a = p1^a1 × p2^a2 × ..., b = p1^b1 × p2^b2 × ...
- HCF = product of p^min(exponents); LCM = product of p^max(exponents).
- To show a number such as 7 × 11 × 13 + 13 is composite, take out a common factor and show it has more than two factors.

**Worked example.** Find HCF and LCM of 96 and 404.
96 = 2^5 × 3; 404 = 2^2 × 101.
HCF = 2^2 = 4. LCM = 2^5 × 3 × 101 = 32 × 303 = 9696.
Check: 4 × 9696 = 38784 and 96 × 404 = 38784. Verified.

**Common errors**
- Using the product formula for three numbers.
- Taking the highest power for HCF (it is the lowest) or the lowest for LCM.
- Treating 1 as a prime.
- Forgetting that primes appearing in only one number are ignored for HCF but included for LCM.

> **🧠 Mnemonic — which power for HCF and LCM**
> **HCF-LOW, LCM-HIGH**
> H — HCF takes the lowest power of common primes
> L — LCM takes the largest (highest) power of all primes
> *Why it sticks:* "HCF = Humble, takes the Least; LCM = Large, takes the Largest".

### 1.2 Irrationality proofs (√2, √3, √5)

**Definition.** An **irrational number** cannot be written as p/q with integers p, q and q not equal to 0. Rationals have terminating or non-terminating repeating decimals; irrationals have non-terminating non-repeating decimals.

**Key facts**
1. Theorem: if a prime p divides a^2, then p divides a. (Follows from the Fundamental Theorem of Arithmetic.)
2. sqrt(p) is irrational for every prime p; hence sqrt(2), sqrt(3), sqrt(5), sqrt(7) are irrational.
3. Sum, difference, product or quotient (non-zero) of a rational and an irrational is irrational, e.g. 3 + 2·sqrt(5).
4. A rational p/q (lowest terms) has a terminating decimal exactly when q = 2^m × 5^n.

**Rules (proof by contradiction, template)**
1. Assume sqrt(p) = a/b, with a, b co-prime integers, b not 0.
2. Square: p·b^2 = a^2, so p divides a^2, so p divides a. Put a = p·c.
3. Then p·b^2 = p^2·c^2, so b^2 = p·c^2, so p divides b.
4. Both a and b are divisible by p, which contradicts "co-prime". So sqrt(p) is irrational.

**Worked example.** Prove 3 + 2·sqrt(5) is irrational.
Suppose it equals the rational r. Then sqrt(5) = (r − 3)/2, which is rational (rational minus rational, divided by 2). But sqrt(5) is irrational. Contradiction, so 3 + 2·sqrt(5) is irrational.

**Common errors**
- Not stating that a and b are co-prime at the start, so no contradiction arises.
- Stopping after "p divides a" without showing p divides b too.
- Claiming sqrt(4) or sqrt(9) is irrational by the same template (it fails because 4 is not prime).
- Saying the sum of two irrationals is always irrational: sqrt(2) + (−sqrt(2)) = 0.

> **🧠 Mnemonic — steps of the irrationality proof**
> **A-S-D-C (Assume, Square, Divide, Contradict)**
> A — Assume sqrt(p) = a/b, co-prime
> S — Square both sides: p·b^2 = a^2
> D — p Divides a, then p divides b
> C — Contradiction with co-prime
> *Why it sticks:* ASDC is the same four-beat rhythm every time.

---

## Unit 2 — Algebra

### 2.1 Polynomials (zeroes, coefficient relations)

**Definition.** A **polynomial** in x is an expression a_n·x^n + ... + a_1·x + a_0 with whole-number powers. The **degree** is the highest power. A **zero** of p(x) is a value k with p(k) = 0; geometrically it is where the graph of y = p(x) meets the x-axis.

**Key facts**
1. Degree 1: linear (graph is a straight line, one zero); degree 2: quadratic (parabola, at most 2 zeroes); degree 3: cubic (at most 3 zeroes).
2. Number of zeroes = number of x-axis intersections; a parabola opening upward has a minimum, downward a maximum.
3. A parabola can cut the x-axis at two points, touch at one, or miss it entirely (no real zeroes).

**Rules**
- Quadratic ax^2 + bx + c with zeroes alpha, beta:
  sum alpha + beta = −b/a; product alpha·beta = c/a.
- Building a quadratic from its zeroes: x^2 − (sum)x + (product).
- Cubic ax^3 + bx^2 + cx + d with zeroes alpha, beta, gamma:
  sum = −b/a; sum of pairwise products = c/a; product = −d/a.
- Division algorithm: p(x) = g(x)·q(x) + r(x), where r(x) = 0 or deg r < deg g.

**Worked example.** Find zeroes of 6x^2 − 3 − 7x and verify the relations.
Arrange: 6x^2 − 7x − 3. Split −7x as −9x + 2x: 3x(2x − 3) + 1(2x − 3) = (3x + 1)(2x − 3). Zeroes: x = −1/3 and 3/2.
Sum = −1/3 + 3/2 = 7/6 = −(−7)/6. Product = (−1/3)(3/2) = −1/2 = −3/6. Both verified.

**Common errors**
- Not arranging in standard form before reading a, b, c.
- Losing the sign: sum is −b/a, not b/a; for cubic product it is −d/a.
- Writing the quadratic as x^2 + (sum)x + product (wrong signs).
- Believing every quadratic graph meets the x-axis.

> **🧠 Mnemonic — sum and product of zeroes**
> **"B-A-C-A": minus B over A, C over A**
> −b/a — sum of zeroes
> c/a — product of zeroes
> *Why it sticks:* read the letters in the order they appear in "minus b by a, c by a"; for a cubic add "minus d by a" for the triple product.

### 2.2 Pair of linear equations in two variables (graphical + algebraic: substitution, elimination)

**Definition.** A **pair of linear equations** a1x + b1y + c1 = 0 and a2x + b2y + c2 = 0 is a system whose common solution (x, y) satisfies both equations. It is **consistent** if a solution exists, **inconsistent** if none.

**Key facts**
1. Graphically, each equation is a line. Intersecting lines: unique solution. Coincident lines: infinitely many solutions (dependent, consistent). Parallel lines: no solution (inconsistent).
2. Substitution: express one variable from one equation, substitute in the other.
3. Elimination: multiply to make coefficients of one variable equal, then add or subtract.
4. Cross-multiplication also appears in the syllabus text but substitution and elimination are the required methods.

**Rules (consistency test)**
- a1/a2 not equal b1/b2: unique solution (intersecting).
- a1/a2 = b1/b2 = c1/c2: infinitely many (coincident).
- a1/a2 = b1/b2 not equal c1/c2: no solution (parallel).
- Reducible equations (e.g. 2/x + 3/y = 13) are solved by putting u = 1/x, v = 1/y.

**Worked example.** Solve 2x + 3y = 11 and 2x − 4y = −24.
Subtract: (2x + 3y) − (2x − 4y) = 11 + 24, so 7y = 35, y = 5.
Then 2x + 15 = 11, so 2x = −4, x = −2. Check: 2(−2) − 4(5) = −24. Verified.

**Word problem pattern.** "Two numbers sum to 27 and differ by 5": x + y = 27, x − y = 5; add: 2x = 32, x = 16, y = 11.

**Common errors**
- Sign slips when subtracting a whole equation (subtract every term).
- Comparing ratios in the wrong order (a1/a2 vs b1/b2, not a1/b1).
- Not stating the answer in context (units, which quantity is x).
- Not checking in both equations.

> **🧠 Mnemonic — consistency of a pair**
> **"Different = One, Same = Many, Almost same = None"**
> a1/a2 ≠ b1/b2 — one solution
> all three ratios equal — infinitely many
> first two equal, third different — no solution
> *Why it sticks:* "almost the same" lines are parallel, so they never meet.

### 2.3 Quadratic equations (factorisation, formula, nature of roots)

**Definition.** A **quadratic equation** is ax^2 + bx + c = 0 with a not equal to 0. Its **roots** are the values of x that satisfy it, the same as the zeroes of the quadratic polynomial.

**Key facts**
1. Methods: factorisation (splitting the middle term), completing the square, quadratic formula.
2. A quadratic has at most two real roots.
3. The **discriminant** D = b^2 − 4ac decides the nature of the roots.

**Rules**
- Quadratic formula: x = [−b ± sqrt(b^2 − 4ac)] / (2a).
- D > 0: two distinct real roots; D = 0: two equal real roots (x = −b/2a); D < 0: no real roots.
- Splitting the middle term: find two numbers with sum b and product a·c.

**Worked example.** Solve 2x^2 − 7x + 3 = 0.
D = 49 − 24 = 25 > 0. x = (7 ± 5)/4, so x = 3 or x = 1/2.
Factorising: 2x^2 − 6x − x + 3 = 2x(x − 3) − 1(x − 3) = (2x − 1)(x − 3). Same roots.

**Worked example (nature).** For what k does kx(x − 2) + 6 = 0 have equal roots? kx^2 − 2kx + 6 = 0, D = 4k^2 − 24k = 4k(k − 6) = 0, and k not 0 so k = 6.

**Common errors**
- Dividing both sides by x and thereby losing the root x = 0.
- Writing 2a as just a or forgetting the denominator covers the whole numerator.
- Mis-signing −b when b is itself negative.
- Accepting a word-problem root that is negative for a length or age.

> **🧠 Mnemonic — nature of roots from the discriminant**
> **"Positive: Two, Zero: One (twice), Negative: None"**
> D > 0 — two real distinct roots
> D = 0 — one repeated real root
> D < 0 — no real roots
> *Why it sticks:* the count of roots equals the sign pattern read left to right.

### 2.4 Arithmetic progressions (nth term, sum)

**Definition.** An **arithmetic progression (AP)** is a list of numbers in which each term after the first is obtained by adding a fixed number d, the **common difference**, to the previous term.

**Key facts**
1. First term a, common difference d = a_(n+1) − a_n (can be negative or zero).
2. Three numbers a − d, a, a + d are convenient for an AP of 3 terms; four terms: a − 3d, a − d, a + d, a + 3d.
3. If a_n is linear in n, the list is an AP.
4. The nth term from the end of a finite AP with last term l: l − (n − 1)d.

**Rules**
- nth term: a_n = a + (n − 1)d.
- Sum of first n terms: S_n = (n/2)[2a + (n − 1)d] = (n/2)(a + l), where l is the last term.
- a_n = S_n − S_(n−1).

**Worked example.** Find the sum of first 20 terms of 3, 7, 11, ...
a = 3, d = 4, n = 20. S_20 = (20/2)[2×3 + 19×4] = 10 × (6 + 76) = 820.
Which term is 99? 3 + (n − 1)4 = 99, so n − 1 = 24, n = 25.

**Common errors**
- Using n instead of (n − 1) in a_n.
- Taking d as a_n − a_(n+1) (wrong direction).
- Confusing S_n with a_n.
- Using (a + l) formula with l that is not the nth term.

> **🧠 Mnemonic — AP formulas**
> **"a plus n-minus-one d"; "half n, two a plus n-minus-one d"**
> a_n = a + (n − 1)d
> S_n = (n/2)[2a + (n − 1)d]
> *Why it sticks:* say it as a chant; the (n − 1) appears in both because only n − 1 steps of d are taken from the first term.

---

## Unit 3 — Coordinate Geometry

### 3.1 Distance formula

**Definition.** The **distance** between points P(x1, y1) and Q(x2, y2) in the Cartesian plane is the length of segment PQ.

**Key facts**
1. Derived from Pythagoras' theorem on the right triangle with legs |x2 − x1| and |y2 − y1|.
2. Distance of P(x, y) from the origin = sqrt(x^2 + y^2).
3. Points on the x-axis have y = 0; on the y-axis, x = 0.

**Rules**
- PQ = sqrt[(x2 − x1)^2 + (y2 − y1)^2].
- Collinear points A, B, C: AB + BC = AC.
- Triangle type: three equal sides is equilateral; two equal is isosceles; a^2 + b^2 = c^2 is right-angled.
- Parallelogram: diagonals bisect each other (equal midpoints); rectangle: diagonals also equal; rhombus: all sides equal; square: all sides and diagonals equal.
- Circle through three points: centre is equidistant from all three.

**Worked example.** Show A(1, 7), B(4, 2), C(−1, −1), D(−4, 4) form a square.
AB = sqrt(9 + 25) = sqrt34; BC = sqrt(25 + 9) = sqrt34; CD = sqrt(9 + 25) = sqrt34; DA = sqrt(25 + 9) = sqrt34.
AC = sqrt(4 + 64) = sqrt68; BD = sqrt(64 + 4) = sqrt68. All sides equal and diagonals equal, so ABCD is a square.

**Common errors**
- Forgetting to square negative differences (the square removes the sign) or dropping the square root.
- Subtracting x from y.
- Declaring a quadrilateral a square without checking the diagonals.
- Using the formula to show collinearity without checking AB + BC = AC.

> **🧠 Mnemonic — distance formula**
> **"Difference of X squared, Difference of Y squared, then Root"**
> Δx — subtract the x-coordinates
> Δy — subtract the y-coordinates
> square each, add, take the square root
> *Why it sticks:* it is Pythagoras on the grid, "root of a-squared plus b-squared".

### 3.2 Section formula (internal division)

**Definition.** A point P divides segment AB **internally** in the ratio m : n if P lies on AB between A and B with AP : PB = m : n.

**Key facts**
1. The **midpoint** is the special case m = n = 1.
2. P always lies between A and B for internal division, and the coordinates are weighted averages.
3. Centroid of a triangle (given in the textbook as an application, not a separate syllabus topic) is the average of the three vertices.

**Rules**
- For A(x1, y1), B(x2, y2) and ratio m : n:
  P = ( (m·x2 + n·x1)/(m + n), (m·y2 + n·y1)/(m + n) ).
- Midpoint: ((x1 + x2)/2, (y1 + y2)/2).
- To find the ratio in which a point P(x, y) divides AB, put the ratio k : 1 and solve for k from one coordinate.
- Points of trisection are found with ratios 1 : 2 and 2 : 1.

**Worked example.** Find the point dividing A(4, −3) and B(8, 5) in the ratio 3 : 1.
x = (3×8 + 1×4)/4 = 28/4 = 7; y = (3×5 + 1×(−3))/4 = 12/4 = 3. P = (7, 3).

**Worked example (ratio).** In what ratio does the x-axis divide A(2, −3), B(5, 6)? Put y = 0: (k×6 + (−3))/(k + 1) = 0, so 6k = 3, k = 1/2, so the ratio is 1 : 2.

**Common errors**
- Swapping the cross-multiplication: m multiplies the second point's coordinate, not the first.
- Forgetting the denominator m + n.
- Taking the ratio as AP : AB instead of AP : PB.
- A negative k means external division, which is not in this syllabus; recheck the signs.

> **🧠 Mnemonic — section formula crossing**
> **"M with the far end, N with the near end"**
> m multiplies x2, y2 (the far point)
> n multiplies x1, y1 (the starting point)
> divide by m + n
> *Why it sticks:* the number closer to the end point pulls P towards it; the "cross" pairing is the usual place to slip.

---

## Unit 4 — Geometry

### 4.1 Triangles — similarity criteria and related theorems

**Definition.** Two polygons of the same number of sides are **similar** if their corresponding angles are equal and their corresponding sides are in the same ratio. Similar figures have the same shape but not necessarily the same size.

**Key facts**
1. All circles are similar, all squares are similar, all equilateral triangles are similar; congruent figures are similar but not conversely.
2. Triangles ABC and PQR: **AAA / AA**, **SSS** (sides proportional), **SAS** (one angle equal and the sides including it proportional).
3. Basic Proportionality Theorem (Thales): a line parallel to one side of a triangle, meeting the other two sides, divides them in the same ratio. Its converse is also true.
4. Area theorem: the ratio of areas of similar triangles equals the square of the ratio of their corresponding sides (also of altitudes, medians, perimeters squared in ratio terms).
5. Pythagoras theorem and its converse are proved using similarity.

**Rules**
- If DE ∥ BC in triangle ABC: AD/DB = AE/EC.
- If triangle ABC ~ triangle PQR: AB/PQ = BC/QR = CA/RP, and ar(ABC)/ar(PQR) = (AB/PQ)^2.
- Right angle at B: AC^2 = AB^2 + BC^2; converse: if AC^2 = AB^2 + BC^2 then angle B = 90°.
- Perpendicular from the right-angle vertex to the hypotenuse creates two triangles similar to the whole and to each other.

**Worked example.** In triangle ABC, DE ∥ BC with AD = 2 cm, DB = 3 cm, AE = 4 cm. Find EC.
AD/DB = AE/EC, so 2/3 = 4/EC, so EC = 12/2 = 6 cm.

**Worked example (area).** Triangles with areas 64 and 121 cm^2; a side of the first is 15.4 cm. Corresponding side of the second: (side ratio)^2 = 64/121, so ratio = 8/11, giving 15.4 × 11/8 = 21.175 cm.

**Common errors**
- Writing similar triangles with vertices in the wrong order (ABC ~ PQR requires A↔P, B↔Q, C↔R).
- Using AD/AB = AE/EC (mixed parts): the correct pairs are AD/DB = AE/EC or AD/AB = AE/AC.
- Squaring the ratio of areas instead of the ratio of sides, or the reverse.
- Using SSA as a similarity test (it is not valid).
- Applying the converse of Pythagoras without checking which side is longest.

> **🧠 Mnemonic — similarity tests**
> **"AAA, SSS, SAS"** (no SSA)
> AAA (AA) — equal angles
> SSS — three sides proportional
> SAS — two sides proportional with the included angle equal
> *Why it sticks:* it is the same three-test list as congruence, with "proportional" replacing "equal" for sides.

### 4.2 Circles — tangent theorems

**Definition.** A **tangent** to a circle is a line that touches the circle at exactly one point, the **point of contact**. A **secant** meets it at two points.

**Key facts**
1. At any point of a circle there is exactly one tangent. From an external point exactly two tangents can be drawn. From an internal point none.
2. Theorem 1: the tangent at any point is perpendicular to the radius through the point of contact.
3. Theorem 2: tangents drawn from an external point to a circle are equal in length.
4. The centre lies on the angle bisector of the angle between the two tangents from an external point, and also on the line through the external point and the centre (bisecting the chord of contact at right angles).
5. A quadrilateral circumscribed about a circle satisfies AB + CD = BC + DA; a parallelogram circumscribing a circle is a rhombus.

**Rules**
- If PT is a tangent and O the centre: angle OTP = 90°, so OP^2 = OT^2 + PT^2, giving PT = sqrt(OP^2 − r^2).
- Tangents PA = PB; the angle between the tangents and the angle at the centre (angle AOB) are supplementary.

**Worked example.** A point Q is 25 cm from the centre O of a circle of radius 7 cm. Tangent QP length?
OP ⟂ PQ, so PQ^2 = OQ^2 − OP^2 = 625 − 49 = 576, so PQ = 24 cm.

**Common errors**
- Forgetting the 90° at the point of contact and trying to use only the radius.
- Using OP (distance to the centre) as the tangent length.
- Assuming a tangent from a point inside the circle exists.
- Assuming angles at the contact points equal 90° for secants.

> **🧠 Mnemonic — tangent facts**
> **"P-E-R-P and E-Q-U-A-L"**
> Perpendicular to radius at the point of contact
> Equal lengths from an external point
> *Why it sticks:* "Perp" and "Equal" are the only two theorems, both of which begin the exam proof.

### 4.3 Constructions removed

**Definition.** The rationalised CBSE syllabus has **removed the Constructions chapter** (division of a line segment, constructing similar triangles and tangents to a circle) from Class 10 theory and from the board paper. This syllabus item is not examined.

**Key facts**
1. No marks are allotted to constructions; the geometry unit weight (15 marks) covers triangles and circles.
2. The ideas (similar triangle by scale factor, tangent from external point) remain useful as background to 4.1 and 4.2.

> ⚠️ Unverified — the original syllabus only says "constructions removed"; no further content to teach, so no formulas are given.

---

## Unit 5 — Trigonometry

### 5.1 Ratios of acute angles

**Definition.** In a right triangle with acute angle A, the **trigonometric ratios** compare sides: sine = opposite/hypotenuse, cosine = adjacent/hypotenuse, tangent = opposite/adjacent; cosecant, secant, cotangent are their reciprocals.

**Key facts**
1. Sides are named relative to the chosen angle: opposite, adjacent, and the hypotenuse (longest, opposite 90°).
2. The ratios depend only on the angle, not on the triangle's size (similar triangles).
3. sin A and cos A are always between 0 and 1 for acute A; sec A and cosec A are at least 1; tan A can be any positive value.
4. Complementary angles: sin(90° − A) = cos A, cos(90° − A) = sin A, tan(90° − A) = cot A, sec(90° − A) = cosec A.

**Rules**
- sin A = P/H, cos A = B/H, tan A = P/B (P perpendicular, B base, H hypotenuse).
- cosec A = H/P, sec A = H/B, cot A = B/P; tan A = sin A / cos A; cot A = cos A / sin A.
- If one ratio is given, draw the triangle, find the third side by Pythagoras, then read off the rest.

**Worked example.** If tan A = 3/4, find sin A and sec A.
P = 3, B = 4, H = sqrt(9 + 16) = 5. sin A = 3/5, sec A = 5/4.

**Common errors**
- Mixing opposite and adjacent when the reference angle changes.
- Writing sin A = sin × A (sin is a function, not a product).
- Thinking the ratios change with the triangle size.
- Writing sin(A + B) = sin A + sin B.

> **🧠 Mnemonic — the three ratios**
> **SOH-CAH-TOA**
> SOH — Sine = Opposite / Hypotenuse
> CAH — Cosine = Adjacent / Hypotenuse
> TOA — Tangent = Opposite / Adjacent
> *Why it sticks:* the standard syllable chant; the reciprocals (cosec, sec, cot) are simply the flipped fractions.

### 5.2 Identities (sin²+cos²=1 etc.)

**Definition.** A **trigonometric identity** is an equation true for every value of the angle for which both sides are defined.

**Key facts**
1. The three Pythagorean identities all come from P^2 + B^2 = H^2 divided by H^2, B^2 or P^2.
2. Proofs of identities: work on the more complicated side (usually the left) and convert to sin and cos.
3. Never "cross-multiply across" the equals sign; transform one side until it equals the other.

**Rules**
- sin^2 A + cos^2 A = 1
- 1 + tan^2 A = sec^2 A
- 1 + cot^2 A = cosec^2 A
- From these: sec^2 A − tan^2 A = 1 and cosec^2 A − cot^2 A = 1, with factoring like (sec A − tan A)(sec A + tan A) = 1.

**Worked example.** Prove (1 + tan^2 A)(1 − sin A)(1 + sin A) = 1.
LHS = sec^2 A × (1 − sin^2 A) = sec^2 A × cos^2 A = (1/cos^2 A) × cos^2 A = 1 = RHS.

**Common errors**
- Writing 1 + cot^2 A = sec^2 A (the correct partner is cosec^2).
- Squaring sin A as sin A^2 and mixing with sin(A^2).
- Cancelling terms across a sum, e.g. (sin A + 1)/(sin A) is not 1 + ... cancellation.
- Not conjugate-multiplying when the denominator is 1 ± sin A.

> **🧠 Mnemonic — the three identities**
> **"Sin-Cos-One, then Tan and Cot add a One"**
> sin^2 + cos^2 = 1
> 1 + tan^2 = sec^2 (t goes with s)
> 1 + cot^2 = cosec^2 (c goes with c)
> *Why it sticks:* "t-s" and "c-c" pairing: tangent pairs with secant; cotangent with cosecant.

### 5.3 Trigonometric values (0°–90°)

**Definition.** The **standard angles** 0°, 30°, 45°, 60° and 90° have exact trigonometric ratios that must be memorised.

**Key facts**
1. tan 90°, sec 90° are not defined (denominator zero); cot 0°, cosec 0° are not defined.
2. sin increases from 0 to 1 as the angle goes 0° to 90°; cos decreases from 1 to 0; tan increases from 0 without bound.
3. The 45-45-90 triangle has sides 1 : 1 : sqrt2; the 30-60-90 triangle has sides 1 : sqrt3 : 2.

**Rules (table)**

| Angle | 0° | 30° | 45° | 60° | 90° |
|---|---|---|---|---|---|
| sin | 0 | 1/2 | 1/sqrt2 | sqrt3/2 | 1 |
| cos | 1 | sqrt3/2 | 1/sqrt2 | 1/2 | 0 |
| tan | 0 | 1/sqrt3 | 1 | sqrt3 | not defined |

- Reciprocals give cosec, sec, cot (e.g. sec 60° = 2, cosec 30° = 2, cot 45° = 1).

**Worked example.** Evaluate 2 tan^2 45° + cos^2 30° − sin^2 60°.
= 2(1) + 3/4 − 3/4 = 2.

**Worked example (equation).** If sin(A − B) = 1/2 and cos(A + B) = 1/2, 0° < A + B ≤ 90°, A > B: A − B = 30°, A + B = 60°, so A = 45°, B = 15°.

**Common errors**
- Swapping sin and cos columns at 30° and 60°.
- Writing tan 90° = 0 or infinity as a fixed "value"; say "not defined".
- Forgetting to rationalise or leave 1/sqrt2 as sqrt2/2 consistently.
- Mis-adding fractions with different surds.

> **🧠 Mnemonic — sin table for 0°, 30°, 45°, 60°, 90°**
> **"0, 1, 2, 3, 4 under root, divided by 4"**
> sin = sqrt(0)/2, sqrt(1)/2, sqrt(2)/2, sqrt(3)/2, sqrt(4)/2
> cos is the same list written in reverse order
> tan = sin / cos
> *Why it sticks:* a counting pattern 0 to 4; you only need to remember "numbers under the root then over 2".

### 5.4 Heights and distances (single/double application, angles 30°/45°/60°)

**Definition.** The **angle of elevation** is the angle between the horizontal and the line of sight to an object above the observer's eye level; the **angle of depression** is the angle below the horizontal to an object lower than the observer.

**Key facts**
1. Angle of elevation from the observer equals the angle of depression from the object (alternate angles, parallel horizontals).
2. A problem is a right triangle; draw a neat figure, mark the known angle and sides, and choose the ratio that links the known and unknown.
3. Height of the observer's eye is added when the observer's height is given.
4. Double application: two angles at two positions give two equations; subtract or equate on the common height.

**Rules**
- Height = distance × tan(angle of elevation).
- tan 30° = 1/sqrt3, tan 45° = 1, tan 60° = sqrt3 are the usual ratios.
- Two observation points on the same line: if the angles are 30° and 60° (towards the object, moving closer), the second distance is half the first.

**Worked example.** From a point 30 m from the foot of a tower, the elevation of the top is 30°. Height?
tan 30° = h/30, so h = 30/sqrt3 = 10·sqrt3 ≈ 17.3 m.

**Worked example (double).** The angle of elevation of a tower's top is 30° from a point P and 60° from a point Q 20 m closer in the same line. Let height = h, distance from Q = x. h = x·sqrt3, h = (x + 20)/sqrt3. So 3x = x + 20, x = 10, h = 10·sqrt3 ≈ 17.3 m.

**Common errors**
- Using sin or cos when tan connects the two known quantities directly.
- Drawing the angle at the wrong vertex (elevation is measured at the observer).
- Forgetting the observer's height or adding it where it should be subtracted.
- Writing decimal sqrt3 too early and carrying rounding errors.

> **🧠 Mnemonic — choosing the ratio**
> **"Look at what you have and what you want"**
> Height and base — use tan
> Height and slanting line — use sin
> Base and slanting line — use cos
> *Why it sticks:* it is SOH-CAH-TOA read as a decision rule: pair the two sides named, pick the matching syllable.

---

## Unit 6 — Mensuration

### 6.1 Areas related to circles (sectors, segments, combinations)

**Definition.** A **sector** is the region enclosed by two radii and the arc between them; a **segment** is the region between a chord and its arc.

**Key facts**
1. Circumference = 2·pi·r, area = pi·r^2; use pi = 22/7 unless told otherwise.
2. A quadrant is a sector of 90°; a semicircle is a sector of 180°.
3. Minor sector is the smaller one; the major sector's angle is (360° − theta).
4. In board questions, shaded regions are found by area of a bigger figure minus a smaller one.

**Rules**
- Length of an arc = (theta/360°) × 2·pi·r.
- Area of a sector = (theta/360°) × pi·r^2.
- Area of a segment = area of sector − area of the triangle formed by the two radii and the chord = (theta/360°) × pi·r^2 − (1/2)·r^2·sin(theta). For theta = 90°, triangle area = r^2/2; for theta = 60°, equilateral so area = (sqrt3/4)r^2.
- Distance moved by a wheel in one revolution = circumference; number of revolutions = distance / circumference.
- The minute hand of a clock sweeps 6° per minute; the hour hand 0.5° per minute.

**Worked example.** Sector of radius 14 cm and angle 60°. Area and arc length?
Area = (60/360) × (22/7) × 14 × 14 = (1/6) × 616 = 102.67 cm^2. Arc = (1/6) × 2 × (22/7) × 14 = (1/6) × 88 = 14.67 cm.

**Worked example (segment).** Chord subtending 60° at the centre of a circle of radius 6 cm. Segment area = (1/6) × pi × 36 − (sqrt3/4) × 36 = 6·pi − 9·sqrt3 = 18.85 − 15.59 = 3.26 cm^2.

**Common errors**
- Using the perimeter formula where area is needed.
- Forgetting that the perimeter of a sector includes the two radii: arc + 2r.
- Forgetting to subtract the triangle for a segment.
- Dividing by 180 instead of 360 (that is for semicircle-based formulas only).

> **🧠 Mnemonic — circle formulas**
> **"Theta over 360 times the whole"**
> arc = (theta/360) × circumference
> sector = (theta/360) × area of circle
> *Why it sticks:* a sector is a fraction of the whole circle; the fraction is the same for arc and area.

### 6.2 Surface areas and volumes (combinations of solids)

**Definition.** The **surface area** is the total area of the outer faces of a solid; the **volume** is the space it occupies. **Curved surface area (CSA)** excludes flat bases; **total surface area (TSA)** includes them.

**Key facts**
1. For combinations (e.g. cone on a hemisphere, cylinder with hemispherical ends) the total surface area is the sum of the exposed surfaces only; the joined faces are not counted.
2. In conversion problems (melting and recasting), the volume stays the same, so volume of old shape = volume of new shapes.
3. Frustum of a cone is no longer in the rationalised syllabus; ⚠️ Unverified — check the current year's list if frustum questions appear.
4. Convert all units to the same unit before substituting.

**Rules**

| Solid | CSA | TSA | Volume |
|---|---|---|---|
| Cuboid (l, b, h) | 2h(l + b) | 2(lb + bh + hl) | l·b·h |
| Cube (a) | 4a^2 | 6a^2 | a^3 |
| Cylinder | 2·pi·r·h | 2·pi·r(r + h) | pi·r^2·h |
| Cone | pi·r·l | pi·r(r + l) | (1/3)·pi·r^2·h |
| Sphere | 4·pi·r^2 | 4·pi·r^2 | (4/3)·pi·r^3 |
| Hemisphere | 2·pi·r^2 | 3·pi·r^2 | (2/3)·pi·r^3 |

- Slant height of a cone: l = sqrt(r^2 + h^2).

**Worked example.** A solid is a cone of height 12 cm and base radius 5 cm on a hemisphere of radius 5 cm. Volume?
Cone: (1/3)·pi·25·12 = 100·pi. Hemisphere: (2/3)·pi·125 = 250·pi/3.
Total = 100·pi + 83.33·pi = 183.33·pi = (550/3)·pi = about 575.9 cm^3 (pi = 3.1416).

**Worked example (recasting).** A metal sphere of radius 3 cm is melted into a wire of radius 0.1 cm. Length: (4/3)·pi·27 = pi·0.01·L, so 36·pi = 0.01·pi·L, L = 3600 cm = 36 m.

**Common errors**
- Using the vertical height instead of the slant height in cone CSA.
- Counting the joining circle twice in a combination.
- Mixing cm and m in the same expression.
- Using the cylinder TSA when a hollow open cylinder has only one base.

> **🧠 Mnemonic — cone and sphere volume**
> **"One-third for pointed, four-thirds for round"**
> cone = (1/3)·pi·r^2·h
> sphere = (4/3)·pi·r^3
> hemisphere = (2/3)·pi·r^3 (half the sphere)
> *Why it sticks:* "pointed things get a third of the cylinder"; sphere gets 4/3 and the hemisphere is half of that.

---

## Unit 7 — Statistics & Probability

### 7.1 Mean/median/mode of grouped data

**Definition.** For **grouped (continuous) data**, observations are arranged in class intervals with frequencies f. The **mean** is the average, the **median** the middle value, and the **mode** the most frequent value, all estimated from the grouped table.

**Key facts**
1. The class mark x = (upper limit + lower limit)/2 represents each class.
2. Mean has three methods: direct, assumed mean, step-deviation.
3. Median and mode need a **modal / median class**: median class is where the cumulative frequency first reaches n/2; modal class has the highest frequency.
4. Relation: 3 Median = Mode + 2 Mean (empirical).
5. A less-than ogive and a more-than ogive intersect at the median (graphical).

**Rules**
- Direct mean = (sum of f·x) / (sum of f).
- Assumed mean: mean = a + (sum of f·d)/(sum of f), d = x − a.
- Step deviation: mean = a + h × (sum of f·u)/(sum of f), u = (x − a)/h.
- Median = l + [(n/2 − cf)/f] × h, where l is the lower limit of the median class, cf the cumulative frequency before it, f its frequency, h class width.
- Mode = l + [(f1 − f0)/(2f1 − f0 − f2)] × h, f1 modal class frequency, f0 before it, f2 after it.

**Worked example (mean).** Classes 0-10, 10-20, 20-30 with f = 4, 6, 10 (n = 20); marks x = 5, 15, 25.
Sum f·x = 20 + 90 + 250 = 360. Mean = 360/20 = 18.

**Worked example (median).** Classes 0-10, 10-20, 20-30, 30-40 with f = 5, 8, 12, 5 (n = 30). n/2 = 15. cf: 5, 13, 25, 30, so median class 20-30, cf before = 13.
Median = 20 + [(15 − 13)/12] × 10 = 20 + 1.67 = 21.67.

**Worked example (mode).** Same data, modal class 20-30 (f1 = 12, f0 = 8, f2 = 5): Mode = 20 + [(12 − 8)/(24 − 8 − 5)] × 10 = 20 + 40/11 = 23.64.

**Common errors**
- Using class limits instead of class marks in mean.
- Using n/2 for the median class with the wrong cf (must be the cf of the class before).
- Not making classes continuous (e.g. 10-19, 20-29) before applying formulas.
- Swapping f0 and f2 in the mode formula.

> **🧠 Mnemonic — the empirical relation and median class**
> **"Mode = 3 Median − 2 Mean"**
> 3 Median = Mode + 2 Mean
> *Why it sticks:* the median is the heavy middle weight: three medians balance one mode and two means.

### 7.2 Classical probability — simple problems

**Definition.** The **theoretical (classical) probability** of an event E, when all outcomes are equally likely, is P(E) = (favourable outcomes) / (total outcomes).

**Key facts**
1. 0 ≤ P(E) ≤ 1; the sure event has probability 1; the impossible event 0.
2. P(E) + P(not E) = 1, so P(not E) = 1 − P(E).
3. Sample space: a coin has 2 outcomes; a die 6; two dice 36; two coins 4; a deck 52 cards.
4. Deck of 52: 4 suits (13 each); 26 red, 26 black; 12 face cards; 4 aces; 4 kings; 4 queens; 4 jacks.
5. Sum of probabilities of all elementary events = 1.

**Rules**
- P(E) = n(E)/n(S).
- For two dice, sums: total 36; sum 7 has 6 ways (1,6)(2,5)(3,4)(4,3)(5,2)(6,1).
- With replacement vs without replacement changes the total after the first draw.

**Worked example.** A die is thrown once. P(prime number)? Primes: 2, 3, 5 so 3 outcomes: 3/6 = 1/2.

**Worked example (cards).** P(drawing a red face card) = 6/52 = 3/26. P(not an ace) = 1 − 4/52 = 12/13.

**Worked example (bag).** A bag has 3 red, 5 blue balls. P(blue) = 5/8; P(red) = 3/8; sum = 1.

**Common errors**
- Counting 1 as a prime number or forgetting to list every prime.
- Writing probability as a ratio like 3:5 instead of a fraction 3/8 (favourable over total, not favourable over unfavourable).
- Giving probability above 1 or negative.
- Treating outcomes as equally likely when they are not (e.g. sum of two dice values, since 7 is more likely than 2).

> **🧠 Mnemonic — probability**
> **"Favourable over Total, between Zero and One"**
> P(E) = favourable / total
> 0 ≤ P(E) ≤ 1
> P(E) + P(not E) = 1
> *Why it sticks:* a chance cannot be below nothing or above everything.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Power choice for HCF/LCM | HCF-LOW, LCM-HIGH | HCF takes lowest power; LCM takes highest power of primes |
| 2 | Irrationality proof steps | A-S-D-C | Assume a/b co-prime, Square, Divide (p divides a and b), Contradict |
| 3 | Sum and product of zeroes | B-A-C-A | sum = −b/a; product = c/a |
| 4 | Consistency of pair of linear equations | Different=One, Same=Many, Almost same=None | ratio tests for unique, infinite, no solution |
| 5 | Nature of roots | Positive Two, Zero One, Negative None | D > 0 two roots; D = 0 one repeated; D < 0 none |
| 6 | AP formulas | a plus n-minus-one d | a_n = a + (n−1)d; S_n = (n/2)[2a + (n−1)d] |
| 7 | Distance formula | Difference X squared, Difference Y squared, Root | sqrt of sum of squared differences |
| 8 | Section formula | M with the far end, N with the near end | (m·x2 + n·x1)/(m+n) |
| 9 | Similarity tests | AAA, SSS, SAS (no SSA) | angles equal; sides proportional; two sides with included angle |
| 10 | Tangent theorems | Perpendicular and Equal | tangent ⟂ radius; tangents from an external point equal |
| 11 | Trig ratios | SOH-CAH-TOA | Sin = O/H, Cos = A/H, Tan = O/A |
| 12 | Trig identities | t-s, c-c pairing | sin²+cos²=1; 1+tan²=sec²; 1+cot²=cosec² |
| 13 | Standard angle values | 0,1,2,3,4 under root over 2 | sin 0°–90° = sqrt(0..4)/2; cos in reverse |
| 14 | Choosing ratio in heights and distances | Look at what you have and what you want | tan: height & base; sin: height & slant; cos: base & slant |
| 15 | Arc and sector | Theta over 360 times the whole | arc = fraction of circumference; sector = fraction of area |
| 16 | Cone and sphere volumes | One-third pointed, four-thirds round | (1/3)πr²h; (4/3)πr³; (2/3)πr³ |
| 17 | Empirical relation | Mode = 3 Median − 2 Mean | 3 Median = Mode + 2 Mean |
| 18 | Probability | Favourable over Total, Zero to One | P = favourable/total; 0 ≤ P ≤ 1 |

---

## Sources
- NCERT, *Mathematics — Textbook for Class X* (rationalised edition), chapters on Real Numbers, Polynomials, Pair of Linear Equations in Two Variables, Quadratic Equations, Arithmetic Progressions, Triangles, Coordinate Geometry, Introduction to Trigonometry, Some Applications of Trigonometry, Circles, Areas Related to Circles, Surface Areas and Volumes, Statistics, Probability.
- CBSE Curriculum for Class X Mathematics (041/241), as summarised in `../SK_Class-10.md` section 3.1.
