---
notes_for: school|HP|Class-09
board: HPBOSE
level: Class 9 (Secondary)
subject: Mathematics
textbook: NCERT-based Class 9 Mathematics (title not asserted; see syllabus §3 caveat)
session: 2026-27
mnemonic_count: 16
last_written: 2026-10-06
---

# HPBOSE Class 9 — Mathematics: Complete Study Notes

*Based on the syllabus in `../HP_Class-09.md` §3.1 · Textbook: NCERT-based; no textbook title is asserted because the syllabus file records conflicting reports.*

## How to use these notes

Each "Area" row of §3.1 of the syllabus is a `##` unit; every listed sub-topic is a `###`. Mnemonics appear as blockquotes headed "Mnemonic" and collected in the Master List at the end.

> ⚠️ Unverified — HPBOSE's own Class 9 Mathematics syllabus and chapter list could not be retrieved. These notes teach the standard NCERT Class 9 content named in the syllabus table. Whether HPBOSE uses the two-level (Proficiency/Advanced) structure is unknown; the notes cover the common Proficiency-level content.

---

## Unit 1 — Number Systems

### 1.1 Rational and irrational numbers

**Definition.** A **rational number** can be written as p/q with p, q integers and q ≠ 0. An **irrational number** cannot be written in that form.

**Key facts**
1. Examples of irrationals: √2, √3, √5, π.
2. Rationals together with irrationals make the **real numbers (R)**.
3. Rational + irrational, and non-zero rational × irrational, are irrational.
4. The sum or product of two irrationals may be rational (√2 × √2 = 2) or irrational (√2 + √3).
5. Between any two real numbers there are infinitely many rationals and irrationals.

**Worked example.** Is 0.101001000100001… rational? Its decimal never terminates and never repeats, so it is irrational.

**Common errors**
- Treating 22/7 as π; it is only an approximation.
- Calling every non-terminating decimal irrational; 0.333… = 1/3 is rational.

> **🧠 Mnemonic — nesting of number sets**
> **N W Z Q R**
> N — Natural
> W — Whole
> Z — Integers
> Q — Rational
> R — Real
> *Why it sticks:* each set sits inside the next like Russian dolls; irrationals live outside Q but inside R.

### 1.2 Real numbers and the number line

**Definition.** Every real number corresponds to exactly one point on the **number line**, and every point on the line represents exactly one real number.

**Key facts**
1. √n can be located by constructing right triangles (the square-root spiral).
2. Decimal expansion: rationals terminate or recur; irrationals neither terminate nor recur.
3. A rational p/q (lowest terms) terminates if q has only prime factors 2 and/or 5.
4. Pure recurring decimals are converted by multiplying by 10, 100, … according to block length, then subtracting.

**Worked example.** Express 0.3535… as p/q. Let x = 0.3535…; 100x = 35.3535…; 100x − x = 35 so 99x = 35 and x = 35/99.

**Worked example (number line).** Locate √2: on [0,1] draw a unit square; its diagonal = √(1² + 1²) = √2. With centre 0 and radius equal to the diagonal, draw an arc cutting the line at √2.

**Common errors**
- Multiplying by 10 when the repeating block has two digits (use 100).
- Believing 0.999… is less than 1; it equals 1.

> **🧠 Mnemonic — which fractions terminate**
> **"2 and 5 are Ten's friends"**
> Denominator with only 2s and 5s (the factors of 10) → terminating decimal.
> Any other prime in the denominator → recurring decimal.
> *Why it sticks:* 10 = 2 × 5, so only 2s and 5s divide neatly into powers of 10.

### 1.3 Laws of exponents for real numbers

**Rules** (a, b > 0; p, q rational)
1. a^p · a^q = a^(p+q)
2. (a^p)^q = a^(pq)
3. a^p / a^q = a^(p−q)
4. a^p · b^p = (ab)^p
5. a^(1/n) = nth root of a; a^(−n) = 1/a^n; a^0 = 1.

**Worked example.** 8^(2/3) = (8^(1/3))² = 2² = 4. 16^(−3/4) = 1/(16^(1/4))³ = 1/2³ = 1/8.

**Common errors**
- Multiplying bases when exponents should be added: 2³ · 2⁴ = 2⁷, not 4⁷.
- Treating a^(−n) as negative; it is the reciprocal.

> **🧠 Mnemonic — exponent laws**
> **"Multiply → Add, Divide → Subtract, Power of power → Multiply"**
> × of same base → add exponents
> ÷ of same base → subtract exponents
> (power)^power → multiply exponents
> *Why it sticks:* the operation drops one rung: × becomes +, ÷ becomes −, power becomes ×.

### 1.4 Operations on real numbers

**Rules** (a, b positive rationals)
1. √(ab) = √a · √b
2. √(a/b) = √a / √b
3. (√a + √b)(√a − √b) = a − b
4. (a + √b)(a − √b) = a² − b
5. (√a + √b)² = a + b + 2√(ab)

**Worked example.** (3 + √7)(3 − √7) = 9 − 7 = 2. (√5 + √2)² = 5 + 2 + 2√10 = 7 + 2√10.

**Common errors**
- Writing √a + √b = √(a + b); √4 + √9 = 5 but √13 ≠ 5.
- Forgetting that the sum of unlike surds cannot be combined.

### 1.5 Rationalisation

**Definition.** **Rationalising** means multiplying numerator and denominator by the **conjugate** so the denominator becomes rational.

**Rules**
- 1/√a = √a / a
- 1/(a + √b) = (a − √b)/(a² − b)
- 1/(√a + √b) = (√a − √b)/(a − b)

**Worked example.** 1/(2 + √3) × (2 − √3)/(2 − √3) = (2 − √3)/(4 − 3) = 2 − √3.

**Common errors**
- Multiplying only the denominator.
- Using the same sign (2 + √3) instead of the conjugate (2 − √3).

---

## Unit 2 — Algebra: Polynomials

### 2.1 Degree

**Definition.** A **polynomial** in x is an expression a₀ + a₁x + … + aₙxⁿ with whole-number powers. Its **degree** is the highest power of x with non-zero coefficient.

**Key facts**
1. Degree 1 is linear, 2 quadratic, 3 cubic.
2. A non-zero constant has degree 0; the zero polynomial has no defined degree.
3. Terms with negative or fractional powers (x⁻¹, √x) do not belong in a polynomial.

**Worked example.** p(x) = 5x³ − 2x² + x − 7 has degree 3, with coefficients 5, −2, 1, −7.

**Common errors**
- Calling x² + 1/x a polynomial.
- Reading the degree from the first term instead of the highest power.

### 2.2 Zeroes

**Definition.** A **zero** of p(x) is a number c with p(c) = 0.

**Key facts**
1. The zero of ax + b (a ≠ 0) is −b/a.
2. A polynomial of degree n has at most n zeroes.
3. Zeroes are the x-coordinates where the graph cuts the x-axis.

**Worked example.** p(x) = x² − 5x + 6. p(2) = 4 − 10 + 6 = 0, p(3) = 9 − 15 + 6 = 0; the zeroes are 2 and 3.

**Common errors**
- Confusing a zero of the polynomial with its constant term.
- Forgetting that a polynomial may have no real zero (x² + 1).

### 2.3 Remainder theorem

**Definition.** If p(x) is divided by (x − a), the remainder is **p(a)**.

**Rules.** For divisor (ax + b), the remainder is p(−b/a).

**Worked example.** Remainder when x³ + 3x² + 3x + 1 is divided by x + 2: p(−2) = −8 + 12 − 6 + 1 = −1.

**Common errors**
- Substituting +a for divisor (x + a); use −a.
- Dividing by (2x − 1) but substituting 1 instead of 1/2.

### 2.4 Factor theorem

**Definition.** (x − a) is a **factor** of p(x) if and only if p(a) = 0.

**Key facts.** Trial values are factors of the constant term (for monic polynomials).

**Worked example.** Is x + 1 a factor of x³ + x² + x + 1? p(−1) = −1 + 1 − 1 + 1 = 0, so yes.

**Common errors**
- Testing p(1) for the factor (x + 1).
- Stopping at the first factor without factorising the quotient.

> **🧠 Mnemonic — remainder and factor theorems**
> **"Zero the divisor, plug it in"**
> Set the divisor to 0 (x − a = 0 → x = a).
> Plug that x into p(x).
> Result = remainder; if the result = 0 the divisor is a factor.
> *Why it sticks:* one routine serves both theorems, and "zero the divisor" stops sign mistakes.

### 2.5 Factorisation

**Definition.** **Factorisation** writes a polynomial as a product of lower-degree polynomials.

**Rules**
1. Take out the common factor first.
2. Quadratic x² + bx + c: find two numbers with product c and sum b (splitting the middle term).
3. Cubics: find a root by the factor theorem, then divide.
4. Use identities (see 2.6).

**Worked example.** x² + 7x + 12: numbers with product 12 and sum 7 are 3 and 4, so (x + 3)(x + 4).

**Common errors**
- Missing the common factor.
- Using numbers with the right sum but wrong product.

### 2.6 Algebraic identities

**Rules**
1. (x + y)² = x² + 2xy + y²
2. (x − y)² = x² − 2xy + y²
3. x² − y² = (x + y)(x − y)
4. (x + a)(x + b) = x² + (a + b)x + ab
5. (x + y + z)² = x² + y² + z² + 2xy + 2yz + 2zx
6. (x + y)³ = x³ + y³ + 3xy(x + y)
7. (x − y)³ = x³ − y³ − 3xy(x − y)
8. x³ + y³ = (x + y)(x² − xy + y²)
9. x³ − y³ = (x − y)(x² + xy + y²)
10. x³ + y³ + z³ − 3xyz = (x + y + z)(x² + y² + z² − xy − yz − zx)

**Worked example.** 103² = (100 + 3)² = 10000 + 600 + 9 = 10609.
Also: if x + y + z = 0 then x³ + y³ + z³ = 3xyz.

**Common errors**
- (x + y)² = x² + y² (middle term missed).
- Sign slip in the second bracket of a sum or difference of cubes.

> **🧠 Mnemonic — sum and difference of cubes signs**
> **SOAP**
> S — Same sign as the original in the first bracket
> O — Opposite sign in the middle of the second bracket
> AP — Always Positive last term
> *Why it sticks:* x³ + y³ = (x + y)(x² − xy + y²): same, opposite, always positive.

---

## Unit 3 — Linear Equations

### 3.1 Linear equations in two variables

**Definition.** A **linear equation in two variables** has the form ax + by + c = 0, where a, b, c are real numbers and a, b are not both zero.

**Key facts**
1. It has infinitely many solutions (pairs (x, y)).
2. Every solution is a point on a straight line.
3. Equations of the form x = k and y = k are lines parallel to the y- and x-axis respectively.

**Worked example.** Write "the cost of a notebook is twice that of a pen" as a linear equation: x = 2y, i.e. x − 2y = 0.

**Common errors**
- Treating a single pair as the only solution.
- Writing ax + by + c = 0 with a = b = 0.

### 3.2 Graphical representation

**Rules.** To draw: choose at least two (preferably three) x-values, compute y, plot, and join with a straight line. The third point is a check.

**Worked example.** Graph x + y = 4: points (0, 4), (2, 2), (4, 0) are collinear; draw the line through them.

**Common errors**
- Joining only two points and not checking a third.
- Swapping the order (x, y) while plotting.

### 3.3 Solutions

**Definition.** A **solution** is an ordered pair (x, y) that satisfies the equation, i.e. a point that lies on its line.

**Key facts**
1. Any point on the line is a solution; any point off the line is not.
2. y = 0 gives the x-intercept; x = 0 gives the y-intercept.

**Worked example.** Is (1, 2) a solution of 2x + 3y = 8? 2 + 6 = 8 — yes. Find k if (2, 1) is a solution of 3x + 2y = k: k = 6 + 2 = 8.

**Common errors**
- Substituting x and y into the wrong places.
- Stopping after verifying one side only.

---

## Unit 4 — Coordinate Geometry

### 4.1 Cartesian plane

**Definition.** The **Cartesian plane** is formed by two perpendicular number lines: the horizontal **x-axis** and the vertical **y-axis**, meeting at the **origin O (0, 0)**.

**Key facts**
1. x-coordinate = **abscissa**; y-coordinate = **ordinate**.
2. A point on the x-axis has y = 0; on the y-axis has x = 0.
3. The system was introduced by René Descartes.

**Worked example.** Point (−3, 2): 3 units left of the y-axis, 2 units above the x-axis.

**Common errors**
- Interchanging abscissa and ordinate.
- Treating (3, 2) and (2, 3) as the same point.

### 4.2 Plotting points

**Rules.** Start at the origin; move along x by the abscissa (right if positive, left if negative); then along y by the ordinate (up if positive, down if negative).

**Worked example.** Plot (4, −3): 4 right, then 3 down.

**Common errors**
- Counting from the previous point rather than from the origin.
- Choosing unequal scales on the two axes without labelling.

### 4.3 Quadrants

**Key facts**
1. The axes divide the plane into four **quadrants**, numbered anticlockwise from the top right.
2. Q I (+, +); Q II (−, +); Q III (−, −); Q IV (+, −).
3. Points on the axes belong to no quadrant.

**Worked example.** (−5, −2) lies in Q III; (0, 4) lies on the y-axis.

**Common errors**
- Numbering quadrants clockwise.
- Placing (0, 4) in a quadrant.

> **🧠 Mnemonic — signs in the quadrants**
> **"++, −+, −−, +−"**
> Q I — (+, +)
> Q II — (−, +)
> Q III — (−, −)
> Q IV — (+, −)
> *Why it sticks:* the x-sign flips first (I → II), then y (II → III), then x again (III → IV): anticlockwise.

---

## Unit 5 — Geometry

### 5.1 Euclid's axioms and postulates

**Definition.** **Axioms** are universal truths assumed without proof; **postulates** are assumptions specific to geometry. A **theorem** is a statement proved from them.

**Key facts**
1. Euclid's axioms include: things equal to the same thing are equal to one another; if equals are added to equals, the wholes are equal; if equals are subtracted from equals, the remainders are equal; things which coincide with one another are equal; the whole is greater than the part; things which are double of the same thing are equal to one another.
2. Euclid's five postulates: (1) a straight line may be drawn from any point to any point; (2) a terminated line can be produced indefinitely; (3) a circle can be drawn with any centre and radius; (4) all right angles are equal; (5) if a line falling on two lines makes interior angles on one side summing to less than two right angles, the two lines meet on that side when produced.
3. Playfair's equivalent of the fifth postulate: through a point not on a line there is exactly one line parallel to it.

**Worked example.** If AB = PQ and PQ = XY, then AB = XY (first axiom).

**Common errors**
- Mixing up "axiom" with "postulate".
- Quoting the fifth postulate as "parallel lines never meet" without the interior-angles condition.

> **🧠 Mnemonic — Euclid's five postulates in order**
> **"Join, Extend, Circle, Right, Parallel"**
> 1 — Join any two points by a line
> 2 — Extend a line indefinitely
> 3 — draw a Circle with any centre and radius
> 4 — all Right angles are equal
> 5 — Parallel postulate
> *Why it sticks:* the list runs from simplest action to the deepest idea.

### 5.2 Lines and angles

**Key facts**
1. Complementary angles sum to 90°; supplementary angles sum to 180°.
2. **Linear pair axiom:** if a ray stands on a line, the adjacent angles sum to 180°.
3. **Vertically opposite angles** are equal.
4. Transversal across parallel lines: corresponding angles are equal, alternate interior angles are equal, co-interior angles sum to 180°. Converses hold.
5. Lines parallel to the same line are parallel to each other.
6. **Angle sum property** of a triangle: 180°. An exterior angle equals the sum of the two interior opposite angles.

**Worked example.** Two parallel lines are cut by a transversal; one co-interior angle is 110°, so the other = 180° − 110° = 70°.

**Common errors**
- Claiming alternate angles are equal without parallel lines.
- Confusing co-interior (sum 180°) with alternate (equal).

> **🧠 Mnemonic — angles made by a transversal**
> **"F, Z, C"**
> F — Corresponding angles equal (F-shape)
> Z — Alternate interior angles equal (Z-shape)
> C — Co-interior angles supplementary (C-shape)
> *Why it sticks:* the letter shape drawn between the parallels shows which angles pair up.

### 5.3 Triangles and congruence

**Definition.** Two triangles are **congruent** if all corresponding sides and angles are equal.

**Rules (congruence criteria)**
1. **SAS** — two sides and the included angle.
2. **ASA** — two angles and the included side.
3. **AAS** — two angles and a non-included side.
4. **SSS** — three sides.
5. **RHS** — right angle, hypotenuse and one side (right triangles only).

**Key facts.** Angles opposite equal sides are equal (isosceles); sides opposite equal angles are equal. In a triangle the longer side is opposite the larger angle. The sum of any two sides is greater than the third.

**Worked example.** In triangle ABC with AB = AC, the bisector AD of angle A meets BC at D. In triangles ABD and ACD: AB = AC, angle BAD = angle CAD, AD common, so by SAS they are congruent and angle B = angle C (CPCT).

**Common errors**
- Using "SSA" or "AAA" as a criterion; neither proves congruence.
- Naming vertices in the wrong correspondence order.

> **🧠 Mnemonic — congruence criteria**
> **"SAS · ASA · AAS · SSS · RHS"**
> SAS — Side-Angle-Side
> ASA — Angle-Side-Angle
> AAS — Angle-Angle-Side
> SSS — Side-Side-Side
> RHS — Right angle-Hypotenuse-Side
> *Why it sticks:* five criteria, always at least one side; AAA and SSA never appear, so remember "no AAA, no SSA".

### 5.4 Quadrilaterals

**Definition.** A **quadrilateral** has four sides; its angle sum is 360°. A **parallelogram** has both pairs of opposite sides parallel.

**Key facts (parallelogram)**
1. Opposite sides are equal; opposite angles are equal.
2. Diagonals bisect each other; each diagonal divides it into two congruent triangles.
3. A quadrilateral with one pair of opposite sides both equal and parallel is a parallelogram.
4. A rhombus has equal sides and perpendicular diagonals; a rectangle has equal diagonals; a square has both.
5. **Mid-point theorem:** the segment joining mid-points of two sides of a triangle is parallel to the third side and half of it. Its converse also holds.

**Worked example.** In a parallelogram two adjacent angles are in ratio 2 : 3; they are supplementary so 2k + 3k = 180°, k = 36°, angles 72° and 108°.

**Common errors**
- Assuming diagonals of a parallelogram are equal (only true for a rectangle).
- Forgetting that adjacent angles of a parallelogram are supplementary.

> **🧠 Mnemonic — special parallelograms and diagonals**
> **"Rectangle Equal, Rhombus Right"**
> Rectangle — diagonals Equal
> Rhombus — diagonals meet at Right angles
> Square — both
> *Why it sticks:* each name starts with its own diagonal property letter.

### 5.5 Circles

**Definition.** A **circle** is the set of points in a plane at a fixed distance (radius) from a fixed point (centre).

**Key facts**
1. Equal chords subtend equal angles at the centre, and conversely.
2. The perpendicular from the centre to a chord bisects the chord; the line from the centre to the mid-point of a chord is perpendicular to it.
3. Equal chords are equidistant from the centre, and conversely.
4. The angle subtended by an arc at the centre is **double** the angle at any point on the remaining circle.
5. Angles in the same segment are equal; the angle in a semicircle is 90°.
6. **Cyclic quadrilateral:** opposite angles sum to 180°; the converse also holds.

**Worked example.** Chord AB subtends 80° at the centre, so it subtends 40° at any point on the major arc.

**Common errors**
- Using the double-angle rule for a point on the minor arc side.
- Confusing "equidistant from centre" with "equal radius".

> **🧠 Mnemonic — centre vs circumference angle**
> **"Centre is Double, Cyclic is 180"**
> Angle at the centre = 2 × angle at the circumference
> Opposite angles of a cyclic quadrilateral sum to 180°
> *Why it sticks:* two short pairings capture the two main angle theorems.

### 5.6 Constructions

**Key facts.** Using only compass and an unmarked ruler:
1. Bisect a given angle.
2. Construct the perpendicular bisector of a line segment.
3. Construct angles of 60°, 90°, 30°, 45°, 120°, 135° etc. by bisection and combination.
4. Construct a triangle given base, sum of the other two sides and one base angle; base, difference of the other two sides and one base angle; or perimeter and two base angles.

**Worked example (angle bisector).** With centre at the vertex draw an arc cutting both arms; from the two cut points draw equal arcs meeting inside the angle; join the vertex to that point.

**Common errors**
- Changing the compass radius between the two intersecting arcs.
- Erasing construction arcs.

### 5.7 Areas of parallelograms and triangles

**Rules**
1. Parallelograms on the same base and between the same parallels have equal area.
2. Area of a parallelogram = base × height.
3. A triangle and a parallelogram on the same base and between the same parallels: triangle area = ½ parallelogram area.
4. Triangles on the same base and between the same parallels have equal area.
5. A median divides a triangle into two triangles of equal area.

**Worked example.** Parallelogram base 12 cm, height 5 cm: area = 60 cm²; triangle on the same base and between the same parallels has area 30 cm².

**Common errors**
- Using the slant side instead of perpendicular height.
- Applying the "same base, same parallels" rule when the parallels differ.

---

## Unit 6 — Mensuration

### 6.1 Heron's formula

**Definition.** For a triangle with sides a, b, c and **semi-perimeter** s = (a + b + c)/2:

**Rules.** Area = √[ s(s − a)(s − b)(s − c) ] (units: square units of the sides).

**Key facts.** Useful when the height is not given. Quadrilateral area: split by a diagonal into two triangles.

**Worked example.** Sides 13, 14, 15: s = 21; area = √(21 × 8 × 7 × 6) = √7056 = 84 cm².

**Common errors**
- Using the perimeter instead of the semi-perimeter.
- Forgetting the square root.

> **🧠 Mnemonic — Heron's formula**
> **"Square root of s, s-a, s-b, s-c"**
> s — semi-perimeter
> (s − a), (s − b), (s − c) — one factor per side
> *Why it sticks:* four factors in a row, reading like a chant.

### 6.2 Surface area and volume of a cube

**Rules** (edge = a)
1. Lateral surface area = 4a²
2. Total surface area = 6a²
3. Volume = a³
4. Diagonal = a√3

**Worked example.** Edge 5 cm: TSA = 6 × 25 = 150 cm²; volume = 125 cm³.

**Common errors**: using 4a² for the total surface; mixing cm² and cm³.

### 6.3 Surface area and volume of a cuboid

**Rules** (l, b, h)
1. Lateral surface area = 2h(l + b)
2. Total surface area = 2(lb + bh + hl)
3. Volume = l × b × h
4. Diagonal = √(l² + b² + h²)

**Worked example.** 8 × 5 × 4 cm: TSA = 2(40 + 20 + 32) = 184 cm²; volume = 160 cm³.

**Common errors**: forgetting top and bottom faces in TSA; adding l + b + h for the diagonal.

### 6.4 Surface area and volume of a cylinder

**Rules** (radius r, height h)
1. Curved surface area = 2πrh
2. Total surface area = 2πr(r + h)
3. Volume = πr²h

**Worked example.** r = 7 cm, h = 10 cm, π = 22/7: CSA = 2 × 22/7 × 7 × 10 = 440 cm²; volume = 22/7 × 49 × 10 = 1540 cm³.

**Common errors**: using diameter for r; leaving out the two circular ends in TSA.

### 6.5 Surface area and volume of a cone

**Rules** (radius r, height h, slant height l; l² = r² + h²)
1. Curved surface area = πrl
2. Total surface area = πr(r + l)
3. Volume = ⅓πr²h

**Worked example.** r = 3 cm, h = 4 cm: l = 5 cm; CSA = π × 3 × 5 = 15π cm²; volume = ⅓π × 9 × 4 = 12π cm³.

**Common errors**: using h instead of l in the CSA; forgetting the ⅓ in volume.

### 6.6 Surface area and volume of a sphere

**Rules** (radius r)
1. Surface area = 4πr²
2. Volume = (4/3)πr³

**Worked example.** r = 7 cm: SA = 4 × 22/7 × 49 = 616 cm²; volume = 4/3 × 22/7 × 343 = 4312/3 ≈ 1437.33 cm³.

**Common errors**: using 2πr² or πr³; using diameter as r.

### 6.7 Surface area and volume of a hemisphere

**Rules** (radius r)
1. Curved surface area = 2πr²
2. Total surface area = 3πr² (including the flat circular top)
3. Volume = (2/3)πr³

**Worked example.** r = 7 cm: CSA = 2 × 22/7 × 49 = 308 cm²; TSA = 462 cm²; volume = 2/3 × 22/7 × 343 ≈ 718.67 cm³.

**Common errors**: forgetting the base circle in TSA; using the sphere volume.

> **🧠 Mnemonic — solids formulas at a glance**
> **"2πr-h, π-r-l, 4πr², 4/3, 2/3"**
> Cylinder CSA = 2πrh
> Cone CSA = πrl
> Sphere SA = 4πr² and V = (4/3)πr³
> Hemisphere CSA = 2πr², V = (2/3)πr³
> *Why it sticks:* hemisphere is exactly half the sphere, so 4 → 2 and 4/3 → 2/3.

---

## Unit 7 — Statistics

### 7.1 Data collection and presentation

**Definition.** **Data** are collected facts or figures. **Primary data** are collected first-hand; **secondary data** come from existing sources. **Raw data** are arranged as an **ungrouped** or **grouped frequency distribution**.

**Key facts**
1. **Frequency** = number of times an observation occurs.
2. **Range** = maximum − minimum.
3. **Class width** = upper limit − lower limit; **class mark** = (upper + lower limit)/2.
4. Classes of a grouped distribution must be non-overlapping (use exclusive form 10–20, 20–30 where needed).

**Worked example.** Marks 5, 8, 5, 6, 8, 8: tally gives 5 → 2, 6 → 1, 8 → 3. Range = 8 − 5 = 3.

**Common errors**
- Putting a value on a class boundary in both classes.
- Using inclusive classes (10–19, 20–29) with a histogram without adjusting for gaps.

### 7.2 Bar graphs, histograms, frequency polygons

**Key facts**
1. **Bar graph:** bars of equal width with gaps; height shows frequency of a category.
2. **Histogram:** continuous classes; bars touch; area proportional to frequency. With unequal class widths, bar height is adjusted (frequency per unit width).
3. **Frequency polygon:** join the mid-points (class marks) of the tops of the histogram bars; close it with zero-frequency classes at both ends.
4. A frequency polygon can also be drawn without a histogram by plotting class marks against frequency.

**Worked example.** For classes 0–10 (f = 3), 10–20 (f = 7), 20–30 (f = 5): plot (5, 3), (15, 7), (25, 5), add (−5, 0) and (35, 0), and join.

**Common errors**
- Leaving gaps between histogram bars.
- Forgetting the extra zero-frequency classes at the ends.

> **🧠 Mnemonic — bar graph vs histogram**
> **"Bars have gaps, Histograms hug"**
> Bar graph — gaps between bars (categories)
> Histogram — bars touch (continuous classes)
> *Why it sticks:* continuous data has no breaks, so the bars hug each other.

### 7.3 Measures of central tendency

**Definition.** A **measure of central tendency** gives one value representing the whole data.

**Rules**
1. **Mean** = Σx / n; for a frequency table, Σfx / Σf.
2. **Median:** the middle value of ordered data. For n odd: value at (n + 1)/2 th place; for n even: average of n/2 th and (n/2 + 1)th values.
3. **Mode:** the most frequently occurring value.

**Worked example.** Data 3, 5, 5, 7, 10: mean = 30/5 = 6; median = 5; mode = 5. For 2, 4, 6, 8: median = (4 + 6)/2 = 5.

**Common errors**
- Finding the median without sorting.
- Dividing by the number of classes instead of Σf in a frequency table.

> **🧠 Mnemonic — mean, median, mode**
> **"Mean = Average, Median = Middle, Mode = Most"**
> Mean — sum divided by count
> Median — middle of the sorted list
> Mode — most frequent
> *Why it sticks:* the three M-words each begin like the thing they measure.

---

## Unit 8 — Probability

### 8.1 Empirical probability

**Definition.** The **empirical (experimental) probability** of an event E is
P(E) = (number of trials in which E occurs) / (total number of trials).

**Key facts**
1. 0 ≤ P(E) ≤ 1; an impossible event has probability 0, a sure event 1.
2. The probabilities of all elementary events of an experiment sum to 1.
3. P(not E) = 1 − P(E).
4. More trials give a more reliable estimate.

**Worked example.** A coin is tossed 100 times with 56 heads: P(head) = 56/100 = 0.56. P(tail) = 1 − 0.56 = 0.44.

**Common errors**
- Writing a probability greater than 1 or negative.
- Using the theoretical value (½) when asked for the experimental one.

> **🧠 Mnemonic — probability range**
> **"Zero never, One surely"**
> 0 — impossible (never happens)
> 1 — certain (surely happens)
> everything else — between 0 and 1
> *Why it sticks:* the two ends of the scale are the two extreme claims.

---

## Unit 9 — Topics moved down from senior classes

### 9.1 Early introductions to advanced algebraic and geometric patterns

**Definition.** **Spiral-curriculum** content: simple forms of ideas formally developed in Classes 10–12, introduced in Class 9 so later study is not a first encounter. Typical examples are identifying patterns in sequences and expressions, and recognising geometric regularities such as symmetry and similar shapes.

**Key facts**
1. Patterns: a rule generating each term from the previous one or from its position.
2. Linear patterns grow by a constant difference; this is the seed of arithmetic progressions (Class 10).
3. Geometric patterns link to ideas such as similarity and symmetry.

**Worked example.** Sequence 3, 7, 11, 15 … has a common difference of 4, so the nth term = 3 + 4(n − 1) = 4n − 1.

**Common errors**
- Guessing the next term without stating the rule.
- Confusing a constant difference (linear) with a constant ratio (geometric).

> ⚠️ Unverified — the syllabus lists this row as "early introductions to advanced algebraic and geometric patterns" without chapter-level detail. The content above is illustrative of the type of material, not a transcription of the HPBOSE or NCERT chapter list.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | nesting of number sets | N W Z Q R | N — Natural; W — Whole; Z — Integers; Q — Rational; R — Real |
| 2 | which fractions terminate | "2 and 5 are Ten's friends" | Denominator with only 2s and 5s (the factors of 10) → terminating decimal.; Any other prime in the denominator → recurring decimal. |
| 3 | exponent laws | "Multiply → Add, Divide → Subtract, Power of power → Multiply" | × of same base → add exponents; ÷ of same base → subtract exponents; (power)^power → multiply exponents |
| 4 | remainder and factor theorems | "Zero the divisor, plug it in" | Set the divisor to 0 (x − a = 0 → x = a).; Plug that x into p(x).; Result = remainder; if the result = 0 the divisor is a factor. |
| 5 | sum and difference of cubes signs | SOAP | S — Same sign as the original in the first bracket; O — Opposite sign in the middle of the second bracket; AP — Always Positive last term |
| 6 | signs in the quadrants | "++, −+, −−, +−" | Q I — (+, +); Q II — (−, +); Q III — (−, −); Q IV — (+, −) |
| 7 | Euclid's five postulates in order | "Join, Extend, Circle, Right, Parallel" | 1 — Join any two points by a line; 2 — Extend a line indefinitely; 3 — draw a Circle with any centre and radius; 4 — all Right angles are equal; 5 — Parallel postulate |
| 8 | angles made by a transversal | "F, Z, C" | F — Corresponding angles equal (F-shape); Z — Alternate interior angles equal (Z-shape); C — Co-interior angles supplementary (C-shape) |
| 9 | congruence criteria | "SAS · ASA · AAS · SSS · RHS" | SAS — Side-Angle-Side; ASA — Angle-Side-Angle; AAS — Angle-Angle-Side; SSS — Side-Side-Side; RHS — Right angle-Hypotenuse-Side |
| 10 | special parallelograms and diagonals | "Rectangle Equal, Rhombus Right" | Rectangle — diagonals Equal; Rhombus — diagonals meet at Right angles; Square — both |
| 11 | centre vs circumference angle | "Centre is Double, Cyclic is 180" | Angle at the centre = 2 × angle at the circumference; Opposite angles of a cyclic quadrilateral sum to 180° |
| 12 | Heron's formula | "Square root of s, s-a, s-b, s-c" | s — semi-perimeter; (s − a), (s − b), (s − c) — one factor per side |
| 13 | solids formulas at a glance | "2πr-h, π-r-l, 4πr², 4/3, 2/3" | Cylinder CSA = 2πrh; Cone CSA = πrl; Sphere SA = 4πr² and V = (4/3)πr³; Hemisphere CSA = 2πr², V = (2/3)πr³ |
| 14 | bar graph vs histogram | "Bars have gaps, Histograms hug" | Bar graph — gaps between bars (categories); Histogram — bars touch (continuous classes) |
| 15 | mean, median, mode | "Mean = Average, Median = Middle, Mode = Most" | Mean — sum divided by count; Median — middle of the sorted list; Mode — most frequent |
| 16 | probability range | "Zero never, One surely" | 0 — impossible (never happens); 1 — certain (surely happens); everything else — between 0 and 1 |

---

## Sources

- Parent syllabus: `../HP_Class-09.md` (§3.1 Mathematics).
- NCERT Class 9 Mathematics (standard content for each listed sub-topic); NCF-SE 2023 for the revised framework.
- Euclid's *Elements* (axioms and postulates).
- Textbook title, chapter order and HPBOSE adoption of the NCF-SE edition are unconfirmed in the syllabus file; see its §3 caveat.
