---
notes_for: school|GJ|Class-09
board: GSEB
level: Class 9 (Secondary)
subject: Mathematics
textbook: Ganit / Mathematics, GSSTB, Standard 9 (NCERT-derived)
session: 2026-27
units_covered: 15
mnemonic_count: 19
last_written: 2026-10-06
---

# GJ (GSEB) Class 9 — Mathematics: Complete Study Notes

*Based on the syllabus in `../GJ_Class-09.md` · Textbook: Ganit / Mathematics, GSSTB, Standard 9*

## How to use these notes

Each unit of §3.1 of the syllabus is a `##` section; each listed sub-topic is a `###`. Mnemonics are marked 🧠 and collected in the Master List at the end. Notes follow the syllabus table order, which may differ slightly from the chapter order in the GSSTB book. The paper has four sections (A objective/MCQ, B very short, C short, D long), so learn definitions for A/B and proofs and constructions for C/D.

---

## Unit 1 — Number Systems

### 1.1 Rational and irrational numbers

**Definition.** A **rational number** can be written as p/q with p, q integers and q ≠ 0. An **irrational number** cannot be written in that form.

**Key facts**
1. Examples of irrationals: √2, √3, √5, π.
2. Rational + irrational (or rational − irrational) is irrational; non-zero rational × irrational is irrational.
3. Sum or product of two irrationals may be rational (√2 × √2 = 2) or irrational (√2 + √3).
4. Between any two rationals there are infinitely many rationals and irrationals.

**Worked example.** Is 3 + √5 rational? If it were, then (3 + √5) − 3 = √5 would be rational, but √5 is irrational. So 3 + √5 is irrational.

**Common errors**
- Treating 22/7 as π. π is irrational; 22/7 is only an approximation.
- Calling √4 or √9 irrational: they equal 2 and 3 (rational).

> **🧠 Mnemonic — number-set nesting**
> **"N W Z Q R"**
> N — Natural, W — Whole, Z — Integers, Q — Rational, R — Real
> *Why it sticks:* each set sits inside the next like Russian dolls; irrationals live outside Q but inside R.

### 1.2 Real numbers and the number line

**Definition.** The **real numbers** R are all rationals and irrationals together; each real number corresponds to exactly one point on the number line, and each point to exactly one real number.

**Key facts**
1. Rationals alone leave "gaps" on the line; irrationals fill them.
2. Successive magnification locates a decimal such as 5.37 between 5.3 and 5.4, then between 5.37 and 5.38.

**Worked example.** To place 2.665 use magnification: lies in (2, 3) → (2.6, 2.7) → (2.66, 2.67) → (2.665, 2.666).

**Common errors**
- Believing only rationals lie on the number line.

### 1.3 Decimal expansions — terminating, recurring, non-recurring

**Definition.** A rational number has a **terminating** or **non-terminating recurring** decimal expansion; an irrational number has a **non-terminating non-recurring** expansion.

**Key facts**
1. p/q (lowest terms) terminates iff q has only 2 and/or 5 as prime factors (7/8 = 0.875).
2. Otherwise it recurs (1/7 = 0.142857 repeating).
3. Writing a recurring decimal as p/q: let x = the decimal, multiply by 10^n (n = length of repeating block), subtract.

**Worked example.** 0.3535… = x. 100x = 35.35…; 99x = 35, so x = 35/99.

**Common errors**
- Multiplying by 10 when the block has two digits (use 100).
- Calling 0.101001000… rational; it never repeats, so it is irrational.

> **🧠 Mnemonic — when does a fraction terminate?**
> **"Two-Five Only"**
> T — Terminates, only if denominator is made of 2s and 5s (as in 10 = 2 × 5)
> *Why it sticks:* decimals are base 10 and 10 = 2 × 5, so only those primes divide cleanly.

### 1.4 Representing √x geometrically

**Definition.** √x for positive real x can be constructed on the number line using a right-angled triangle (Pythagoras) or the semicircle method.

**Rules / steps**
1. Mark A and B with AB = x units on a line; extend by 1 unit to C (BC = 1).
2. Find the midpoint O of AC and draw a semicircle with diameter AC.
3. Draw BD perpendicular to AC at B meeting the semicircle at D. Then BD = √x.
4. Swing arc with centre B, radius BD to cut the line at E; BE = √x.

**Worked example.** For √3: use legs √2 and 1 → hypotenuse √(2 + 1) = √3 (square-root spiral).

**Common errors**
- Extending by 1 unit on the wrong side, or not drawing BD perpendicular.

### 1.5 Operations on real numbers

**Rules** (a, b positive reals)
1. √(ab) = √a × √b.
2. √(a/b) = √a / √b.
3. (√a + √b)(√a − √b) = a − b.
4. (a + √b)(a − √b) = a² − b.

**Worked example.** (3 + √7)(3 − √7) = 9 − 7 = 2.

**Common errors**
- Writing √(a + b) = √a + √b. It is false (√(9 + 16) = 5 but √9 + √16 = 7).

### 1.6 Laws of exponents for real numbers

**Rules** (a > 0; p, q rational)
1. a^p × a^q = a^(p+q)
2. (a^p)^q = a^(pq)
3. a^p / a^q = a^(p−q)
4. a^p × b^p = (ab)^p
5. a^(1/n) = ⁿ√a; a^(−n) = 1/aⁿ; a⁰ = 1.

**Worked example.** 2^(2/3) × 2^(1/3) = 2^1 = 2. And 64^(1/3) = 4; 64^(−1/2) = 1/8.

**Common errors**
- Multiplying exponents when multiplying powers of the same base (you add them).

> **🧠 Mnemonic — exponent laws**
> **"Multiply → Add, Divide → Subtract, Power → Multiply"**
> M→A, D→S, P→M: same base; product adds, quotient subtracts, power-of-power multiplies
> *Why it sticks:* each operation "drops one level" (× → +, ÷ → −, power → ×).

### 1.7 Rationalisation

**Definition.** **Rationalising** the denominator means removing the surd from the denominator by multiplying numerator and denominator by its **conjugate**.

**Rules**
1. 1/√a = √a / a.
2. 1/(a + √b) = (a − √b)/(a² − b).
3. 1/(√a + √b) = (√a − √b)/(a − b).

**Worked example.** 1/(2 + √3) = (2 − √3)/(4 − 3) = 2 − √3.

**Common errors**
- Multiplying only the denominator. Multiply top and bottom by the same factor.
- Using the same sign (2 + √3) as the multiplier instead of the conjugate.

---

## Unit 2 — Polynomials

### 2.1 Polynomials in one variable

**Definition.** A **polynomial** in x is an expression Σ aₙxⁿ with non-negative integer powers; **degree** is the highest power.

**Key facts**
1. Degree 1 linear, 2 quadratic, 3 cubic; a constant is degree 0; the zero polynomial has no defined degree.
2. 1/x, √x, x^(−2) are not polynomials.

**Worked example.** 5x³ − 2x + 7 has degree 3, coefficients 5, 0, −2, 7.

**Common errors**
- Saying x + 1/x is a polynomial.

### 2.2 Zeroes of a polynomial

**Definition.** A **zero** of p(x) is a number c with p(c) = 0.

**Key facts**
1. A linear polynomial ax + b has one zero: −b/a.
2. A polynomial of degree n has at most n zeroes.
3. A zero can be any real number, including 0.

**Worked example.** p(x) = 2x − 6: p(3) = 0, so 3 is the zero.

**Common errors**
- Confusing "a zero polynomial" with "a zero of a polynomial".

### 2.3 Remainder theorem

**Definition.** If p(x) is divided by (x − a), the **remainder** is p(a).

**Worked example.** p(x) = x³ + 3x² + 3x + 1 ÷ (x + 2): a = −2, remainder = −8 + 12 − 6 + 1 = −1.

**Common errors**
- Using p(2) for divisor (x + 2). Set the divisor to 0: x + 2 = 0 → x = −2.

### 2.4 Factor theorem

**Definition.** (x − a) is a factor of p(x) iff p(a) = 0.

**Worked example.** Is x + 1 a factor of x³ + x² + x + 1? p(−1) = −1 + 1 − 1 + 1 = 0, so yes.

**Common errors**
- Trying factors that do not divide the constant term. Test ±(factors of the constant term).

> **🧠 Mnemonic — remainder and factor theorem**
> **"Zero the divisor, Plug it in"**
> Z — set divisor = 0 to get a; P — plug a into p(x): value = remainder; if the value is 0, it is a factor
> *Why it sticks:* the one recipe handles both theorems.

### 2.5 Factorisation of quadratic and cubic polynomials

**Rules**
1. Quadratic x² + bx + c: find two numbers with sum b and product c (splitting the middle term). For ax² + bx + c find numbers with sum b and product ac.
2. Cubic: find a root by trial (factor theorem), divide, then factorise the quadratic quotient.

**Worked example.** x² + 5x + 6 = (x + 2)(x + 3). x³ − 6x² + 11x − 6: p(1) = 0, so (x − 1) is a factor; quotient x² − 5x + 6 = (x − 2)(x − 3).

**Common errors**
- Sign slips when the product is negative (the two numbers have opposite signs).

### 2.6 Algebraic identities including (x+y+z)², x³±y³ and x³+y³+z³−3xyz

**Rules**
1. (x + y)² = x² + 2xy + y²; (x − y)² = x² − 2xy + y²; x² − y² = (x + y)(x − y).
2. (x + y + z)² = x² + y² + z² + 2xy + 2yz + 2zx.
3. (x + y)³ = x³ + y³ + 3xy(x + y); (x − y)³ = x³ − y³ − 3xy(x − y).
4. x³ + y³ = (x + y)(x² − xy + y²); x³ − y³ = (x − y)(x² + xy + y²).
5. x³ + y³ + z³ − 3xyz = (x + y + z)(x² + y² + z² − xy − yz − zx). So if x + y + z = 0 then x³ + y³ + z³ = 3xyz.

**Worked example.** 103 × 97 = (100 + 3)(100 − 3) = 10000 − 9 = 9991. If a + b + c = 0 with a = 2, b = 3, c = −5: sum of cubes = 8 + 27 − 125 = −90 = 3(2)(3)(−5).

**Common errors**
- Dropping the middle term 2xy in (x + y)².
- Mixing the signs inside the second bracket of the cube identities.

> **🧠 Mnemonic — signs in sum/difference of cubes**
> **"SOAP"**
> S — Same sign as the original in the first bracket
> O — Opposite sign in the middle of the second bracket
> A — Always Positive last term
> *Why it sticks:* x³ + y³ = (x + y)(x² − xy + y²): same, opposite, always positive.

---

## Unit 3 — Coordinate Geometry

### 3.1 Cartesian plane

**Definition.** The **Cartesian plane** is formed by two perpendicular number lines, the x-axis (horizontal) and y-axis (vertical), used to fix the position of a point by an ordered pair (x, y).

**Key facts**
1. Named after René Descartes.
2. The position of a point is unique for an ordered pair; (2, 3) ≠ (3, 2).

**Common errors**
- Interchanging the coordinates.

### 3.2 Axes, origin, quadrants

**Definition.** The axes meet at the **origin** (0, 0); they divide the plane into four **quadrants**.

**Key facts**
1. I: (+, +); II: (−, +); III: (−, −); IV: (+, −), numbered anticlockwise from the top-right.
2. Points on the x-axis are (x, 0); on the y-axis (0, y).

**Worked example.** (−3, 4) lies in quadrant II; (5, −1) in IV; (0, −2) on the negative y-axis (no quadrant).

**Common errors**
- Assigning axis points to a quadrant.

> **🧠 Mnemonic — signs by quadrant**
> **"Anticlockwise: ++ , −+ , −− , +−"**
> I — both positive; II — x negative, y positive; III — both negative; IV — x positive, y negative
> *Why it sticks:* start at top-right and walk anticlockwise, flipping x first, then y, then x again.

### 3.3 Plotting points

**Rules**
1. From the origin move x units along the x-axis (right if +, left if −).
2. From there move y units parallel to the y-axis (up if +, down if −).
3. Mark the point and label it.

**Worked example.** Plot P(−2, 3): 2 left, 3 up.

**Common errors**
- Choosing different scales on the two axes without noting it.

### 3.4 Abscissa and ordinate

**Definition.** In (x, y), x is the **abscissa** (distance from the y-axis) and y is the **ordinate** (distance from the x-axis).

**Worked example.** For (4, −7): abscissa 4, ordinate −7.

**Common errors**
- Reversing the two terms.

> **🧠 Mnemonic — abscissa before ordinate**
> **"A before O, X before Y"**
> A — Abscissa = x; O — Ordinate = y (alphabetical order matches x before y)
> *Why it sticks:* alphabet order and coordinate order agree.

---

## Unit 4 — Linear Equations in Two Variables

### 4.1 Solution of a linear equation

**Definition.** A **linear equation in two variables** has the form ax + by + c = 0 (a, b not both zero). A **solution** is an ordered pair (x, y) that satisfies it.

**Key facts**
1. It has infinitely many solutions.
2. Each solution is a point on its line.

**Worked example.** x + 2y = 6: solutions (0, 3), (2, 2), (6, 0).

**Common errors**
- Reporting a single answer when infinitely many exist.

### 4.2 Graph of ax+by+c=0

**Rules**
1. Find at least two (preferably three) solutions by putting x = 0, y = 0, and another value.
2. Plot and join; extend both ways. All points on the line are solutions.

**Worked example.** 2x + y = 4: points (0, 4), (2, 0), (1, 2). The line through them is the graph.

**Common errors**
- Plotting only two points with an arithmetic slip and no third as a check.

### 4.3 Equations of lines parallel to the axes

**Key facts**
1. x = a is a vertical line parallel to the y-axis at distance |a|.
2. y = b is a horizontal line parallel to the x-axis at distance |b|.
3. x = 0 is the y-axis; y = 0 is the x-axis.

**Worked example.** y = −3 is a horizontal line 3 units below the x-axis.

**Common errors**
- Swapping: x = 2 is NOT parallel to the x-axis.

---

## Unit 5 — Introduction to Euclid's Geometry

### 5.1 Euclid's definitions, axioms and postulates

**Definition.** Euclid (c. 300 BCE, *Elements*) built geometry from **definitions**, **axioms** (common notions: general truths) and **postulates** (geometry-specific assumptions).

**Key facts**
1. Axioms: things equal to the same thing are equal; if equals are added to equals the wholes are equal; equals subtracted from equals leave equals; things that coincide are equal; the whole is greater than the part; things double of the same thing are equal; halves of the same thing are equal.
2. Postulates: (1) a straight line can be drawn from any point to any point; (2) a terminated line can be produced indefinitely; (3) a circle can be drawn with any centre and radius; (4) all right angles are equal; (5) the fifth postulate (parallel postulate).
3. A **theorem** is a statement proved from axioms and earlier results.

**Common errors**
- Mixing axioms and postulates: axioms are general, postulates are specific to geometry.

> **🧠 Mnemonic — Euclid's five postulates**
> **"Line, Extend, Circle, Right, Parallel" — "Little Elephants Chase Round Pigs"**
> L — Line between two points; E — Extend a line; C — Circle any centre/radius; R — all Right angles equal; P — Parallel postulate
> *Why it sticks:* the order is the order of the postulates.

### 5.2 Equivalent versions of the fifth postulate

**Definition.** Euclid's fifth postulate: if a line falling on two lines makes the interior angles on one side together less than two right angles, the two lines meet on that side when extended.

**Key facts**
1. **Playfair's axiom** (equivalent): for every line l and a point P not on l, there is a unique line through P parallel to l.
2. Equivalent: two distinct intersecting lines cannot both be parallel to the same line.

**Common errors**
- Thinking Playfair's axiom and the fifth postulate are different assumptions; they are logically equivalent.

---

## Unit 6 — Lines and Angles

### 6.1 Intersecting and non-intersecting lines

**Definition.** Lines that meet at a point are **intersecting**; lines in a plane that never meet are **parallel** (non-intersecting).

**Key facts**
1. Two distinct lines meet in at most one point.
2. **Collinear** points lie on one line.

**Common errors**
- Calling two lines in a plane "non-intersecting" when they have merely not been drawn long enough.

### 6.2 Pairs of angles

**Key facts**
1. **Complementary**: sum 90°. **Supplementary**: sum 180°.
2. **Adjacent angles** share a vertex and a common arm, with interiors apart.
3. **Linear pair**: adjacent angles whose non-common arms form a line; sum 180°.
4. **Vertically opposite angles** (two lines cross) are equal.
5. Axiom: if a ray stands on a line, the two adjacent angles sum to 180°; conversely if two adjacent angles sum to 180°, the non-common arms form a line.

**Worked example.** Lines cross, one angle is 70°: its linear-pair neighbours are 110°, the vertically opposite angle is 70°.

**Common errors**
- Calling any two supplementary angles a linear pair; they must also be adjacent.

> **🧠 Mnemonic — complementary vs supplementary**
> **"C before S, 90 before 180"**
> C — Complementary = Corner (90°); S — Supplementary = Straight (180°)
> *Why it sticks:* C is for Corner, S is for Straight line.

### 6.3 Parallel lines and a transversal

**Rules** (transversal cuts two parallel lines)
1. Corresponding angles are equal.
2. Alternate interior angles are equal.
3. Interior angles on the same side of the transversal are supplementary.
4. Converses also hold: equal corresponding or alternate angles, or supplementary co-interior angles, imply the lines are parallel.

**Worked example.** Corresponding angle 65° → alternate interior 65° → co-interior 115°.

**Common errors**
- Applying these equalities when the lines are not known to be parallel.

> **🧠 Mnemonic — angle pairs by letter shape**
> **"F, Z, C"**
> F — Corresponding angles (equal); Z — Alternate angles (equal); C (or U) — Co-interior angles (sum 180°)
> *Why it sticks:* trace the letter over the diagram to find the pair.

### 6.4 Lines parallel to the same line

**Rule.** Lines parallel to the same line are parallel to each other.

**Worked example.** If l ∥ m and m ∥ n, then l ∥ n.

**Common errors**
- Assuming this works in 3D; here we are in a plane.

### 6.5 Angle sum property of a triangle

**Rule.** The sum of the three angles of a triangle is 180°. The **exterior angle** equals the sum of the two interior opposite angles.

**Proof idea.** Draw a line through one vertex parallel to the opposite side; alternate angles give the sum 180°.

**Worked example.** Angles x, 2x, 3x: 6x = 180°, x = 30°; angles 30°, 60°, 90°.

**Common errors**
- Using the exterior-angle rule with an adjacent interior angle.

---

## Unit 7 — Triangles

### 7.1 Congruence criteria — SAS, ASA, AAS, SSS, RHS

**Definition.** Two triangles are **congruent** if their corresponding sides and angles are equal (same shape and size).

**Rules**
1. **SAS**: two sides and the included angle equal.
2. **ASA**: two angles and the included side equal.
3. **AAS**: two angles and a non-included side equal.
4. **SSS**: all three sides equal.
5. **RHS**: in right triangles, hypotenuse and one side equal.
6. AAA and SSA (non-right) are not criteria.

**Worked example.** In ΔABC and ΔPQR, AB = PQ, ∠B = ∠Q, BC = QR ⇒ ΔABC ≅ ΔPQR (SAS), with A↔P, B↔Q, C↔R.

**Common errors**
- Writing the congruence in the wrong vertex order.
- Using SSA or AAA.

> **🧠 Mnemonic — valid congruence tests**
> **"SAS, ASA, AAS, SSS, RHS"**
> Five tests: Side-Angle-Side, Angle-Side-Angle, Angle-Angle-Side, Side-Side-Side, Right-Hypotenuse-Side. Banned: AAA and SSA
> *Why it sticks:* AAA fixes shape but not size, and SSA does not pin down the triangle; every valid test includes at least one side.

### 7.2 Properties of an isosceles triangle

**Rules**
1. Angles opposite equal sides are equal.
2. Sides opposite equal angles are equal.
3. In an equilateral triangle all angles are 60°.

**Worked example.** AB = AC, ∠A = 40° ⇒ ∠B = ∠C = 70°.

**Common errors**
- Reading "opposite" incorrectly: the angle opposite AB is ∠C.

### 7.3 Inequalities in a triangle

**Rules**
1. Larger side is opposite the larger angle and vice versa.
2. Sum of any two sides is greater than the third.
3. Exterior angle is greater than either interior opposite angle.

**Worked example.** Can sides 3, 4, 8 form a triangle? 3 + 4 = 7 < 8, so no.

**Common errors**
- Checking only one pair of sides; check the two smaller against the largest.

---

## Unit 8 — Quadrilaterals

### 8.1 Angle sum property

**Rule.** The four angles of a quadrilateral sum to 360° (split by a diagonal into two triangles).

**Worked example.** Angles 80°, 100°, 110°, x: x = 360° − 290° = 70°.

**Common errors**
- Using 180° for a quadrilateral.

### 8.2 Types

**Key facts**
1. **Parallelogram**: both pairs of opposite sides parallel.
2. **Rectangle**: parallelogram with a right angle (all 90°, equal diagonals).
3. **Rhombus**: parallelogram with equal sides (diagonals bisect at 90°).
4. **Square**: rectangle and rhombus together.
5. **Trapezium**: one pair of parallel sides. **Kite**: two pairs of adjacent equal sides.

**Common errors**
- Saying every rectangle is a square; the reverse is true.

> **🧠 Mnemonic — quadrilateral family**
> **"Square ⊂ Rectangle/Rhombus ⊂ Parallelogram ⊂ Trapezium"**
> A square is the "king": it has every property of the rectangle and the rhombus
> *Why it sticks:* each name inherits the properties of the larger family above it.

### 8.3 Properties of a parallelogram

**Rules**
1. A diagonal divides it into two congruent triangles.
2. Opposite sides are equal; opposite angles are equal.
3. Diagonals bisect each other.

**Worked example.** One angle 65° ⇒ adjacent 115°, opposite 65°.

**Common errors**
- Assuming diagonals are equal (true only for a rectangle).

### 8.4 Conditions for a parallelogram

**Rules.** A quadrilateral is a parallelogram if:
1. both pairs of opposite sides are equal; or
2. both pairs of opposite angles are equal; or
3. the diagonals bisect each other; or
4. one pair of opposite sides is equal and parallel.

**Common errors**
- Using "one pair of opposite sides equal" without "and parallel".

### 8.5 The mid-point theorem

**Rule.** The line joining the midpoints of two sides of a triangle is parallel to the third side and half of it. **Converse:** a line through the midpoint of one side parallel to another side bisects the third side.

**Worked example.** In ΔABC, D, E midpoints of AB, AC, BC = 10 ⇒ DE ∥ BC, DE = 5.

**Common errors**
- Saying DE = BC/2 without naming which side it is parallel to.

---

## Unit 9 — Areas of Parallelograms and Triangles

### 9.1 Figures on the same base and between the same parallels

**Definition.** Two figures are on the **same base and between the same parallels** if they share a base and their opposite vertices/sides lie on a line parallel to that base.

**Key facts**
1. Congruent figures have equal areas (but equal areas need not be congruent).
2. Area of a parallelogram = base × height.

**Common errors**
- Using the slant side instead of the perpendicular height.

### 9.2 Parallelograms and triangles on the same base

**Rules**
1. Parallelograms on the same base and between the same parallels have equal areas.
2. A triangle and a parallelogram on the same base and between the same parallels: triangle = ½ parallelogram.
3. Triangles on the same base and between the same parallels have equal areas; a median divides a triangle into two equal-area triangles.

**Worked example.** Parallelogram area 40 cm²: triangle on the same base and between the same parallels has area 20 cm².

**Common errors**
- Applying the theorem when the figures are not between the same parallels.

---

## Unit 10 — Circles

### 10.1 Circle and related terms

**Definition.** A **circle** is the set of points in a plane at a fixed distance (radius) from a fixed point (centre).

**Key facts**
1. Chord, diameter (longest chord = 2r), arc, major/minor arc, segment, sector, semicircle, secant, tangent (preview), concentric circles.
2. Points inside have distance < r; on the circle = r; outside > r.

> **🧠 Mnemonic — parts of a circle**
> **"Rough Diamonds Cut Sharp Arcs"**
> R — Radius; D — Diameter; C — Chord; S — Secant/Sector/Segment; A — Arc
> *Why it sticks:* a short story of a diamond cutter working on a circle.

### 10.2 Angle subtended by a chord

**Rules**
1. Equal chords subtend equal angles at the centre; conversely equal angles at the centre mean equal chords.

**Worked example.** AB = CD, ∠AOB = 70° ⇒ ∠COD = 70°.

**Common errors**
- Applying to chords of different circles with different radii.

### 10.3 Perpendicular from the centre to a chord

**Rules**
1. The perpendicular from the centre to a chord bisects the chord.
2. The line from the centre to the midpoint of a chord is perpendicular to it.

**Worked example.** Radius 5, chord 8 ⇒ half-chord 4 ⇒ distance from centre = √(25 − 16) = 3.

**Common errors**
- Using the full chord length as one leg of the right triangle.

### 10.4 Equal chords and their distances

**Rules.** Equal chords of a circle are equidistant from the centre, and chords equidistant from the centre are equal.

**Common errors**
- Measuring distance to the end of the chord rather than perpendicular.

### 10.5 Angle subtended by an arc

**Rules**
1. The angle subtended by an arc at the centre is twice that at any point on the remaining circle.
2. Angles in the same segment are equal.
3. Angle in a semicircle is 90°.

**Worked example.** Arc subtends 100° at centre ⇒ 50° at the circumference.

**Common errors**
- Using the angle in the opposite segment.

### 10.6 Cyclic quadrilaterals

**Definition.** A quadrilateral whose four vertices lie on a circle.

**Rules**
1. Opposite angles are supplementary (sum 180°).
2. Converse: if opposite angles sum to 180°, it is cyclic.
3. Exterior angle = interior opposite angle.

**Worked example.** ∠A = 85° ⇒ ∠C = 95°.

**Common errors**
- Using this for a parallelogram that is not a rectangle (it is not cyclic).

> **🧠 Mnemonic — circle angle theorems**
> **"Twice at Centre, Same in Segment, 90 in Semicircle, 180 in Cyclic"**
> T — 2 × at centre; S — same segment equal; 90 — semicircle; 180 — cyclic opposite angles
> *Why it sticks:* four short phrases in the order the textbook proves them.

---

## Unit 11 — Constructions

### 11.1 Bisecting an angle

**Steps.** With centre at the vertex draw an arc cutting both arms; from those two points draw equal arcs meeting inside the angle; join the vertex to the meeting point.

**Common errors**
- Changing the compass width between the two arcs.

### 11.2 Perpendicular bisector

**Steps.** With centre A and radius more than half AB, draw arcs above and below; repeat from B with the same radius; join the two intersection points. This line is the perpendicular bisector of AB.

### 11.3 Constructing angles of 60°, 30°, 90°, 45°

**Steps**
1. 60°: arc from A cutting the ray at P; with centre P and the same radius cut the arc at Q; AQ makes 60°.
2. 30°: bisect 60°. 90°: construct 60° then 120° from it and bisect, or perpendicular. 45°: bisect 90°.

> **🧠 Mnemonic — angle constructions**
> **"60 halves to 30, 90 halves to 45"**
> 60 → bisect → 30; 90 → bisect → 45; 90° is built from 60° and 120° arcs, then its midline bisected
> *Why it sticks:* only one real build (60°) and the rest come from bisecting.

### 11.4 Constructing triangles from given base, base angle and sum or difference of two sides, and from perimeter and two base angles

**Cases**
1. Base BC, ∠B and AB + AC: draw BX at ∠B, cut BD = AB + AC, join DC, perpendicular bisector of DC meets BD at A.
2. Base BC, ∠B and AB − AC (AB > AC): cut BD = AB − AC on BX, join DC, perpendicular bisector of DC meets BX at A.
3. Perimeter and two base angles: draw XY = perimeter, make angles B and C at its ends, bisect them, intersection A; perpendicular bisectors of AX and AY meet XY at B and C.

**Common errors**
- Missing the perpendicular bisector step; swapping the sum and difference cases.

---

## Unit 12 — Heron's Formula

### 12.1 Area of a triangle from its three sides

**Rule.** Area = √[s(s − a)(s − b)(s − c)], where s = (a + b + c)/2 is the semi-perimeter.

**Worked example.** a = 13, b = 14, c = 15: s = 21; area = √(21 × 8 × 7 × 6) = √7056 = 84.

**Common errors**
- Using the full perimeter in place of s.

> **🧠 Mnemonic — Heron's formula**
> **"S-S-S-S under a root"**
> s, (s − a), (s − b), (s − c) multiplied inside the square root
> *Why it sticks:* four S's in a row.

### 12.2 Application to quadrilaterals and to composite figures

**Method.** Split a quadrilateral by a diagonal into two triangles and add their Heron areas; for composite figures add or subtract component areas.

**Worked example.** Quadrilateral ABCD with AB = 3, BC = 4, CD = 5, DA = 6 and diagonal AC = 5: ΔABC (3,4,5 right-angled) = 6; ΔACD (5,5,6): s = 8, area = √(8 × 3 × 3 × 2) = 12; total = 18.

**Common errors**
- Choosing a diagonal whose length is not given.

---

## Unit 13 — Surface Areas and Volumes

### 13.1 Cube, cuboid, right circular cylinder, cone and sphere

**Rules**
| Solid | CSA/LSA | TSA | Volume |
|---|---|---|---|
| Cube (a) | 4a² | 6a² | a³ |
| Cuboid (l, b, h) | 2h(l + b) | 2(lb + bh + hl) | lbh |
| Cylinder (r, h) | 2πrh | 2πr(r + h) | πr²h |
| Cone (r, h, l) | πrl | πr(r + l) | ⅓πr²h |
| Sphere (r) | 4πr² | 4πr² | (4/3)πr³ |

where l (cone) = √(r² + h²).

**Worked example.** Cylinder r = 7, h = 10 (π = 22/7): CSA = 2 × 22/7 × 7 × 10 = 440; volume = 22/7 × 49 × 10 = 1540.

**Common errors**
- Using height instead of slant height for the cone's curved surface.
- Forgetting the 1/3 in the cone volume.

> **🧠 Mnemonic — cone, cylinder, sphere volume**
> **"Cone = one-third of Cylinder; Sphere = 4/3 π r cubed"**
> V(cone) = ⅓ V(cylinder) of same r, h; V(sphere) = (4/3)πr³ and area 4πr²
> *Why it sticks:* three cones fill one cylinder; the sphere's 4 appears in both its formulas.

### 13.2 Hemisphere

**Rules** (radius r)
1. CSA = 2πr²; TSA = 3πr²; Volume = (2/3)πr³.

**Worked example.** r = 7: TSA = 3 × 22/7 × 49 = 462.

**Common errors**
- Using 4πr² for the hemisphere's TSA; remember the flat circle adds πr².

### 13.3 Combined solids

**Method.** Add volumes of the parts; for surface area add only exposed surfaces (subtract the joined faces).

**Worked example.** A cylinder (r = 7, h = 10) with a hemisphere on top: volume = 1540 + (2/3)(22/7)(343) = 1540 + 718.67 ≈ 2258.67 cm³.

**Common errors**
- Counting the joined circular face twice in surface area.

---

## Unit 14 — Statistics

### 14.1 Collection and presentation of data

**Definition.** **Data** are facts or figures collected for a purpose. **Primary** data are collected first-hand; **secondary** data come from existing sources.

**Key facts**
1. Raw data are organised into tables.
2. **Range** = highest − lowest value.

### 14.2 Frequency distribution

**Definition.** A **frequency distribution** shows how many times each value (or class) occurs.

**Key facts**
1. **Tally marks** count frequency in fives.
2. Class size = upper limit − lower limit; **class mark** = (upper + lower)/2.
3. Continuous classes must not overlap, and the upper limit of one class is excluded from it and included in the next.

**Worked example.** Class 10–20 has class mark 15, class width 10.

**Common errors**
- Putting the upper limit inside the class.

### 14.3 Bar graph, histogram and frequency polygon

**Key facts**
1. **Bar graph**: equal-width separated bars for discrete categories.
2. **Histogram**: touching rectangles for continuous classes, area proportional to frequency (heights proportional when class widths are equal).
3. **Frequency polygon**: join midpoints (class marks) of the tops of the bars; add classes with zero frequency at each end to close it.

**Common errors**
- Leaving gaps in a histogram or plotting at class limits instead of marks.

### 14.4 Mean, median and mode of ungrouped data

**Rules**
1. **Mean** = Σx / n.
2. **Median**: arrange in order; if n odd, middle term ((n + 1)/2)th; if n even, average of (n/2)th and (n/2 + 1)th.
3. **Mode**: value with the highest frequency.

**Worked example.** Data 3, 5, 5, 7, 10: mean = 30/5 = 6; median = 5; mode = 5. For 2, 4, 6, 8: median = (4 + 6)/2 = 5.

**Common errors**
- Finding the median without sorting.
- Dividing the total by the number of distinct values instead of n.

> **🧠 Mnemonic — three averages**
> **"Mean = Mathematical, Median = Middle, Mode = Most"**
> Mean — add and divide; Median — middle after sorting; Mode — most frequent
> *Why it sticks:* all three start with M but each follow-on word says what it does.

---

## Unit 15 — Probability

### 15.1 Empirical (experimental) probability from observed data

**Definition.** The **empirical probability** of an event E = (number of trials in which E happened) / (total number of trials).

**Key facts**
1. 0 ≤ P(E) ≤ 1; impossible event 0; sure event 1.
2. Sum of probabilities of all elementary outcomes of an experiment = 1.
3. More trials give a more reliable estimate.

**Worked example.** A coin tossed 100 times shows 56 heads: P(head) = 56/100 = 0.56; P(tail) = 0.44.

**Common errors**
- Giving a probability greater than 1 or negative; mixing up favourable trials with total trials.

> **🧠 Mnemonic — probability**
> **"Favourable over Total"**
> F — number of trials where the event happened; T — total number of trials
> *Why it sticks:* the fraction can never exceed 1 because favourable is a part of total.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Number-set nesting | N W Z Q R | Natural, Whole, Integers, Rational, Real |
| 2 | Terminating fractions | Two-Five Only | Denominator made only of 2s and 5s terminates |
| 3 | Exponent laws | Multiply → Add, Divide → Subtract, Power → Multiply | Same-base rules |
| 4 | Remainder/factor theorem | Zero the divisor, Plug it in | Set divisor to 0, evaluate |
| 5 | Cube identity signs | SOAP | Same, Opposite, Always Positive |
| 6 | Quadrant signs | ++ , −+ , −− , +− | Quadrants I to IV anticlockwise |
| 7 | Abscissa/ordinate | A before O, X before Y | Abscissa = x, Ordinate = y |
| 8 | Euclid's postulates | Little Elephants Chase Round Pigs | Line, Extend, Circle, Right angles, Parallel |
| 9 | Complementary vs supplementary | C = Corner, S = Straight | 90° vs 180° |
| 10 | Parallel line angle pairs | F, Z, C | Corresponding, Alternate, Co-interior |
| 11 | Congruence criteria | SAS, ASA, AAS, SSS, RHS | Valid tests; no AAA or SSA |
| 12 | Quadrilateral hierarchy | Square at the top | Square, Rectangle/Rhombus, Parallelogram, Trapezium |
| 13 | Parts of a circle | Rough Diamonds Cut Sharp Arcs | Radius, Diameter, Chord, Secant/Sector/Segment, Arc |
| 14 | Circle angle theorems | Twice at Centre, Same in Segment, 90 in Semicircle, 180 in Cyclic | Four angle theorems |
| 15 | Angle constructions | 60 halves to 30, 90 halves to 45 | Build 60°, bisect for the rest |
| 16 | Heron's formula | S-S-S-S under a root | s, s−a, s−b, s−c |
| 17 | Solid volumes | Cone = one-third Cylinder | Cone ⅓πr²h; sphere (4/3)πr³ |
| 18 | Averages | Mean = Mathematical, Median = Middle, Mode = Most | Three measures |
| 19 | Probability | Favourable over Total | Empirical probability |

---

## Sources

- GSSTB Standard 9 Mathematics (NCERT-derived).
- NCERT Class 9 Mathematics.
- Parent syllabus: `../GJ_Class-09.md` (§3.1).
