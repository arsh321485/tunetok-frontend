---
notes_for: school|UP|Class-09
board: UPMSP
level: Class 9 (Secondary)
subject: Mathematics
textbook: NCERT Mathematics, Class IX
session: 2026-27
units_covered: 12
mnemonic_count: 15
last_written: 2026-10-06
---

# Uttar Pradesh Class 9 — Mathematics: Complete Study Notes

*Based on the syllabus in `../UP_Class-09.md` §3.2 · Textbook: NCERT Mathematics, Class IX*

## How to use these notes

Every chapter of §3.2 is a `##` section and every listed sub-topic has its own `###` heading in syllabus order. Each gives definition, key facts, rules, a worked example, common errors and a mnemonic where there is something to memorise. All mnemonics are gathered in the Master List at the end.

> ⚠️ Unverified — The parent syllabus was transcribed from Careers360, not from the UPMSP PDFs, and no Class 9 unit-wise marks blueprint was retrieved. Class 9 is a school-level examination (70 written + 30 internal). These notes follow the standard NCERT Class IX content named in the syllabus; where NCERT has revised its books, the board's own list governs.

---

## Chapter 1 — Number Systems

### 1.1 Introduction

**Definition.** The **number system** is the hierarchy of numbers N ⊂ W ⊂ Z ⊂ Q ⊂ R built up from counting numbers to all points on the number line.

**Key facts**
1. N = {1, 2, 3, …}; W = N ∪ {0}; Z = {…, −2, −1, 0, 1, 2, …}.
2. A **rational number** is p/q with p, q integers, q ≠ 0; Q includes all integers and fractions.
3. Between any two rational numbers there are infinitely many rational numbers.

**Rules.** To find n rationals between a and b, write them with a common denominator large enough to leave n gaps (or use the mean repeatedly).

**Worked example.** Find a rational number between 1/2 and 3/4. Mean = (1/2 + 3/4)/2 = (5/4)/2 = 5/8.

**Common errors**
- Calling 0 a natural number.
- Writing p/0 as a rational number (denominator must not be zero).

> **🧠 Mnemonic — nested number sets**
> **"No Wonder Zebras Quietly Run"**
> N — Natural
> W — Whole
> Z — Integers (German *Zahlen*)
> Q — Rational (quotient)
> R — Real
> *Why it sticks:* each set sits inside the next like nested boxes.

### 1.2 Irrational numbers

**Definition.** An **irrational number** is a real number that cannot be written as p/q (p, q integers, q ≠ 0); its decimal expansion is non-terminating and non-repeating.

**Key facts**
1. √2, √3, √5, π are irrational. √p is irrational for every prime p.
2. Rational + irrational, and non-zero rational × irrational, are irrational.
3. Sum/product of two irrationals may be rational: √2 × √2 = 2.
4. π = circumference/diameter is irrational; 22/7 is only an approximation.

**Worked example.** Is 2 + √3 rational? If 2 + √3 = r (rational), then √3 = r − 2 would be rational — contradiction. So it is irrational.

**Common errors**
- Treating 22/7 or 3.14 as the exact value of π.
- Assuming √(perfect square) is irrational (√16 = 4 is rational).

### 1.3 Real numbers and their decimal expansions

**Definition.** **Real numbers** are all rational and irrational numbers; each corresponds to exactly one point on the number line and has a decimal expansion.

**Key facts**
1. Rational numbers: decimal **terminates** (1/8 = 0.125) or is **non-terminating recurring** (1/3 = 0.3̄).
2. Irrational numbers: non-terminating **non-recurring**.
3. Every real number is a point on the number line and every point is a real number.
4. Successive magnification locates a decimal such as 5.37 by zooming into 5–6, 5.3–5.4, 5.37.

**Rules.** To convert a recurring decimal x to p/q: multiply by 10^k (k = length of repeating block), subtract the original, and solve.

**Worked example.** Express 0.\overline{35} as p/q. x = 0.3535…; 100x = 35.3535…; 99x = 35; x = 35/99.

**Common errors**
- Multiplying by 10 when the block has two digits (use 100).
- Forgetting that 0.9999… = 1.

> **🧠 Mnemonic — decimal type vs number type**
> **"Stop or Repeat = Rational; Never = Irrational"**
> Stop — terminating decimal, rational
> Repeat — recurring decimal, rational
> Never (no end, no pattern) — irrational
> *Why it sticks:* a decimal with an end or a pattern can be tamed into a fraction.

### 1.4 Operations on real numbers

**Rules**
1. For a, b > 0: √(ab) = √a · √b; √(a/b) = √a / √b; (√a + √b)(√a − √b) = a − b; (√a)² = a.
2. (a + √b)(a − √b) = a² − b.
3. **Rationalising**: 1/(a + √b) = (a − √b)/(a² − b).

**Worked example.** Rationalise 1/(√5 + √2). Multiply by (√5 − √2)/(√5 − √2): (√5 − √2)/(5 − 2) = (√5 − √2)/3.

**Common errors**
- Writing √a + √b = √(a + b).
- Multiplying numerator but not denominator by the conjugate.

### 1.5 Laws of exponents for real numbers

**Rules** (a > 0, p, q rational)
1. a^p · a^q = a^(p+q)
2. (a^p)^q = a^(pq)
3. a^p / a^q = a^(p−q)
4. a^p · b^p = (ab)^p
5. a^(1/n) = ⁿ√a; a^(−n) = 1/a^n; a⁰ = 1.

**Worked example.** Simplify 16^(3/4). 16 = 2⁴, so (2⁴)^(3/4) = 2³ = 8.

**Common errors**
- Adding exponents when bases differ (2³ · 3² ≠ 6⁵).
- Treating a^(1/2) as a/2.

> **🧠 Mnemonic — laws of exponents**
> **"Multiply — Add; Power of power — Multiply; Divide — Subtract"**
> Same base, multiply — add powers
> Power raised to power — multiply powers
> Same base, divide — subtract powers
> *Why it sticks:* the operation drops one level: × becomes +, power becomes ×, ÷ becomes −.

---

## Chapter 2 — Polynomials

### 2.1 Introduction

**Definition.** An **algebraic expression** is a combination of constants and variables joined by +, −, ×, ÷; those whose variable exponents are non-negative integers are polynomials.

**Key facts**
1. Terms are the parts added/subtracted; coefficient is the numerical factor of a term.
2. Expressions like 1/x or √x are not polynomials.

**Worked example.** x² − 3x + 5 is a polynomial; x + 1/x is not (negative power).

**Common errors**
- Calling 2x^(1/2) a polynomial term.

### 2.2 Polynomials in one variable

**Definition.** A **polynomial in one variable** x is p(x) = a_n xⁿ + … + a₁x + a₀ where n is a whole number and a_n ≠ 0; n is its **degree**.

**Key facts**
1. By degree: 1 linear, 2 quadratic, 3 cubic. Constant non-zero polynomial has degree 0; the zero polynomial's degree is not defined.
2. By terms: monomial (1), binomial (2), trinomial (3).

**Worked example.** p(x) = 4x³ − x + 7 is a cubic trinomial; value at x = 2: 32 − 2 + 7 = 37.

**Common errors**
- In several variables the degree of a term is the sum of exponents (3x²y has degree 3), not just the exponent of x.
- Saying the degree of 5 is 1.

> **🧠 Mnemonic — names by degree**
> **"Constant, Linear, Quadratic, Cubic — 0, 1, 2, 3"**
> 0 — constant
> 1 — linear
> 2 — quadratic
> 3 — cubic
> *Why it sticks:* the order mirrors counting up from zero.

### 2.3 Zeroes of a polynomial

**Definition.** A **zero** of p(x) is a number c such that p(c) = 0.

**Key facts**
1. A linear polynomial ax + b has exactly one zero, −b/a.
2. A non-zero constant polynomial has no zero; every real number is a zero of the zero polynomial.
3. A polynomial of degree n has at most n zeroes.

**Rules.** **Remainder Theorem:** if p(x) is divided by (x − a), the remainder is p(a). **Factor Theorem:** (x − a) is a factor of p(x) iff p(a) = 0.

**Worked example.** Is (x − 2) a factor of x³ − 3x² + x + 2? p(2) = 8 − 12 + 2 + 2 = 0, so yes.

**Common errors**
- Using p(−a) for divisor (x − a); the value is p(a). For (x + a) use p(−a).
- Forgetting a zero must make the whole polynomial 0.

### 2.4 Factorisation of polynomials

**Definition.** **Factorisation** is writing a polynomial as a product of polynomials of lower degree.

**Rules**
1. Take out the common factor first.
2. Quadratic x² + bx + c: find two numbers with sum b and product c; for ax² + bx + c split the middle term into numbers with sum b and product ac.
3. Cubic: find a zero by trial among factors of the constant term, then divide (factor theorem).

**Worked example.** Factorise 6x² + 5x − 6. ac = −36; numbers 9 and −4 (sum 5): 6x² + 9x − 4x − 6 = 3x(2x + 3) − 2(2x + 3) = (2x + 3)(3x − 2).

**Common errors**
- Leaving a common factor out.
- Sign errors when the product is negative.

### 2.5 Algebraic identities

**Rules**
1. (x + y)² = x² + 2xy + y²
2. (x − y)² = x² − 2xy + y²
3. x² − y² = (x + y)(x − y)
4. (x + a)(x + b) = x² + (a + b)x + ab
5. (x + y + z)² = x² + y² + z² + 2xy + 2yz + 2zx
6. (x + y)³ = x³ + y³ + 3xy(x + y); (x − y)³ = x³ − y³ − 3xy(x − y)
7. x³ + y³ = (x + y)(x² − xy + y²); x³ − y³ = (x − y)(x² + xy + y²)
8. x³ + y³ + z³ − 3xyz = (x + y + z)(x² + y² + z² − xy − yz − zx); so if x + y + z = 0 then x³ + y³ + z³ = 3xyz.

**Worked example.** Evaluate 104 × 96 = (100 + 4)(100 − 4) = 10000 − 16 = 9984.

**Common errors**
- Dropping the middle term 2xy in (x + y)².
- Wrong signs in the sum/difference of cubes second factor.

> **🧠 Mnemonic — sum and difference of cubes sign pattern**
> **"SOAP"**
> S — Same sign as the original (first bracket)
> O — Opposite sign (middle term of second bracket)
> AP — Always Positive (last term of second bracket)
> *Why it sticks:* a four-letter word that fixes all three signs: x³ + y³ = (x + y)(x² − xy + y²).

---

## Chapter 3 — Coordinate Geometry

### 3.1 Introduction

**Definition.** **Coordinate geometry** fixes the position of a point in a plane using ordered numbers measured from two perpendicular reference lines.

**Key facts**
1. Position on a line needs one number; on a plane, two.
2. Introduced by René Descartes (hence "Cartesian").

**Worked example.** A seat given as (row 3, seat 5) is a two-number address, like (3, 5) in the plane.

**Common errors**
- Reading (3, 5) the same as (5, 3); order matters.

### 3.2 The Cartesian system

**Definition.** The **Cartesian plane** has a horizontal **x-axis** and a vertical **y-axis** meeting at the **origin O(0, 0)**; a point is written (x, y) with x its abscissa and y its ordinate.

**Key facts**
1. The axes divide the plane into four **quadrants**, numbered anticlockwise from the top right.
2. Signs: I (+, +); II (−, +); III (−, −); IV (+, −).
3. Points on the x-axis are (x, 0); on the y-axis (0, y).
4. Distance of (x, y) from the y-axis is |x|; from the x-axis is |y|.

**Worked example.** Locate (−3, 2): 3 left of the origin, 2 up — quadrant II. (−3, −2) is in quadrant III.

**Common errors**
- Plotting y first.
- Putting a point like (0, 4) in a quadrant (it lies on the y-axis).

> **🧠 Mnemonic — quadrant signs**
> **"Plus-Plus, Minus-Plus, Minus-Minus, Plus-Minus: PP MP MM PM"**
> I — (+, +)
> II — (−, +)
> III — (−, −)
> IV — (+, −)
> *Why it sticks:* walk anticlockwise from the top right; only the x-sign flips first (left side), then y-sign flips, then x-sign flips back.

---

## Chapter 4 — Linear Equations in Two Variables

### 4.1 Introduction

**Definition.** A **linear equation in two variables** can be written ax + by + c = 0, where a, b, c are real and a, b are not both zero.

**Key facts**
1. Examples: x + y = 5, 2x − 3y = 7.
2. Equations such as x² + y = 1 are not linear.

**Worked example.** Write "the sum of two numbers is 10" as x + y − 10 = 0 (a = b = 1, c = −10).

**Common errors**
- Forgetting to move all terms to one side to read a, b, c.

### 4.2 Linear equations

**Definition.** A linear equation in two variables is an equation in which the highest power of each variable is 1 and which has two unknowns.

**Key facts**
1. It has **infinitely many** solutions.
2. Its graph is a **straight line**.
3. x = k is a line parallel to the y-axis; y = k is parallel to the x-axis.
4. Equation of the x-axis is y = 0; of the y-axis is x = 0.

**Worked example.** Express 3x + 4 = 0 in two variables: 3x + 0·y + 4 = 0, graph is the vertical line x = −4/3.

**Common errors**
- Believing a linear equation in two variables has a unique solution.

### 4.3 Solution of a linear equation

**Definition.** A **solution** is a pair (x, y) that makes both sides equal; it is a point on the line.

**Rules.** Choose x, compute y (or vice versa) to produce several solutions; plot two or three and join to draw the line; a third point is a check.

**Worked example.** For 2x + y = 6: x = 0 gives y = 6; x = 3 gives y = 0; x = 1 gives y = 4. Points (0, 6), (3, 0), (1, 4) lie on one line.

**Common errors**
- Plotting a point with a wrong sign and not noticing because only two points were used.
- Assuming (x, y) and (y, x) are the same solution.

---

## Chapter 5 — Introduction to Euclid's Geometry

### 5.1 Introduction

**Definition.** **Euclid's Elements** (c. 300 BCE, Alexandria) organised geometry as logical deductions from a small set of definitions, axioms and postulates.

**Key facts**
1. Earlier geometry in Egypt (Nile land measurement), India (Sulbasutras) and Babylon was practical.
2. Euclid's work has 13 books.
3. A **theorem** is a statement proved using definitions and axioms.

**Worked example.** Shape properties used by Indian Sulbasutras for altar construction were rules, while Euclid proves them logically.

**Common errors**
- Thinking Euclid invented all geometry; he systematised it.

### 5.2 Euclid's definitions, axioms and postulates

**Definition.** **Axioms** are general assumptions common to all mathematics; **postulates** are assumptions specific to geometry.

**Key facts — Euclid's five postulates**
1. A straight line may be drawn from any point to any point.
2. A terminated line can be produced indefinitely.
3. A circle can be drawn with any centre and radius.
4. All right angles are equal.
5. If a straight line falling on two straight lines makes the interior angles on one side together less than two right angles, the two lines meet on that side when produced indefinitely.

**Key facts — common axioms**
1. Things equal to the same thing are equal to one another.
2. If equals are added to equals, the wholes are equal.
3. If equals are subtracted from equals, the remainders are equal.
4. Things which coincide with one another are equal.
5. The whole is greater than the part.
6. Things which are double of the same thing are equal.
7. Things which are halves of the same thing are equal.

**Rules.** Equivalent form of the fifth postulate (Playfair's axiom): through a point not on a line there is exactly one line parallel to the given line. Two distinct lines cannot have more than one point in common.

**Worked example.** If AB = CD and CD = EF, then AB = EF (axiom 1). If AB = CD, adding BC to both gives AC = BD (axiom 2).

**Common errors**
- Mixing up axioms and postulates.
- Believing definitions like "a point is that which has no part" need proof (they are accepted).

> **🧠 Mnemonic — five postulates in order**
> **"Join, Extend, Circle, Right, Parallel"**
> Join — line through any two points
> Extend — produce a line segment indefinitely
> Circle — draw with any centre and radius
> Right — all right angles are equal
> Parallel — the fifth (parallel) postulate
> *Why it sticks:* the five verbs tell the story from a line to parallels.

---

## Chapter 6 — Lines and Angles

### 6.1 Introduction

**Definition.** A **line** is a straight, endless path; an **angle** is formed when two rays share a common end-point (the vertex).

**Key facts**
1. Angle types: acute (<90°), right (90°), obtuse (90°–180°), straight (180°), reflex (180°–360°).
2. Angles are measured in degrees.

**Worked example.** 135° is obtuse; 250° is reflex.

**Common errors**
- Calling 180° an obtuse angle.

### 6.2 Basic terms and definitions

**Definition.** A **line segment** has two end-points; a **ray** has one; **collinear points** lie on one line.

**Key facts**
1. **Complementary** angles sum to 90°; **supplementary** angles sum to 180°.
2. **Adjacent angles** share a common vertex and a common arm, with no common interior points.
3. A **linear pair** is two adjacent angles whose non-common arms form a line; they sum to 180°.
4. **Vertically opposite angles** (formed by two intersecting lines) are equal.

**Worked example.** Complement of 38° = 52°; supplement of 38° = 142°.

**Common errors**
- Adding to 180° for complementary angles.

> **🧠 Mnemonic — complementary vs supplementary**
> **"C comes before S; 90 comes before 180"**
> C — Complementary — 90°
> S — Supplementary — 180°
> *Why it sticks:* alphabetical order matches numerical order.

### 6.3 Intersecting and non-intersecting lines

**Definition.** Two lines in a plane either **intersect** at exactly one point or are **parallel** (never meet).

**Key facts**
1. Two distinct lines have at most one common point.
2. Axiom: if a ray stands on a line, the sum of the two adjacent angles is 180° (linear pair axiom); the converse is also true.
3. Theorem: if two lines intersect, vertically opposite angles are equal.

**Worked example.** Lines AB and CD meet at O; angle AOC = 70°. Then angle BOD = 70° (vertically opposite) and angle AOD = 180° − 70° = 110°.

**Common errors**
- Treating non-adjacent angles at the intersection as equal when they are supplementary.

### 6.4 Pairs of angles

**Definition.** When a **transversal** cuts two lines, it forms eight angles in named pairs.

**Key facts**
1. Corresponding angles; alternate interior angles; interior angles on the same side of the transversal.
2. If the lines are **parallel**: corresponding angles are equal; alternate interior angles are equal; interior angles on the same side are supplementary.
3. Conversely, if any of these holds, the lines are parallel.

**Worked example.** AB ∥ CD, transversal makes an angle of 65° (interior). Alternate interior angle = 65°; co-interior angle = 115°.

**Common errors**
- Using these relations when the lines are not known to be parallel.

> **🧠 Mnemonic — which pairs are equal (parallel lines)**
> **"F = Equal, Z = Equal, C = 180"**
> F-shape — corresponding angles equal
> Z-shape — alternate interior angles equal
> C-shape — co-interior (same side) angles sum 180°
> *Why it sticks:* the letter you can trace between the parallels gives the rule.

### 6.5 Lines parallel to the same line

**Definition.** Lines parallel to the same line are parallel to one another.

**Key facts**
1. If l ∥ m and m ∥ n then l ∥ n.
2. **Angle sum property of a triangle:** sum of the three angles = 180°.
3. **Exterior angle property:** an exterior angle equals the sum of the two interior opposite angles.

**Worked example.** Triangle angles 50° and 60°; third = 180° − 110° = 70°; the exterior angle at the 70° vertex = 110°.

**Common errors**
- Using exterior angle = sum of all three.

---

## Chapter 7 — Triangles

### 7.1 Introduction

**Definition.** A **triangle** is a closed figure bounded by three line segments; it has three vertices, three sides and three angles.

**Key facts**
1. By sides: scalene, isosceles, equilateral. By angles: acute, right, obtuse.
2. Angle sum = 180°.

**Worked example.** Sides 5, 5, 8: isosceles.

**Common errors**
- Thinking an equilateral triangle is not isosceles.

### 7.2 Congruence of triangles

**Definition.** Two figures are **congruent** if they have exactly the same shape and size; they coincide when placed one over the other.

**Key facts**
1. Written △ABC ≅ △PQR means A ↔ P, B ↔ Q, C ↔ R, the order matters.
2. Corresponding parts of congruent triangles are equal (**CPCT**).

**Worked example.** If △ABC ≅ △PQR then AB = PQ, BC = QR, ∠B = ∠Q.

**Common errors**
- Writing the vertices in the wrong correspondence order.

### 7.3 Criteria for congruence of triangles

**Rules**
1. **SAS** — two sides and the included angle equal.
2. **ASA** — two angles and the included side equal.
3. **AAS** — two angles and any corresponding side equal (follows from ASA).
4. **SSS** — all three sides equal.
5. **RHS** — right angle, hypotenuse and one side equal.

**Worked example.** In △ABC and △DEF, AB = DE, ∠B = ∠E, BC = EF → SAS, △ABC ≅ △DEF.

**Common errors**
- Using SSA or AAA; neither guarantees congruence.
- Applying SAS when the angle is not the included one.

> **🧠 Mnemonic — valid congruence tests**
> **"SAS, ASA, AAS, SSS, RHS" — never SSA or AAA**
> S — Side, A — Angle, R — Right angle, H — Hypotenuse
> Five valid combinations: SAS, ASA, AAS, SSS, RHS
> Invalid: SSA (non-right) and AAA
> *Why it sticks:* the "bad" combos are the ones you must not write in an answer.

### 7.4 Some properties of a triangle

**Key facts**
1. Angles opposite equal sides are equal; sides opposite equal angles are equal.
2. Each angle of an equilateral triangle is 60°.
3. In a triangle, the greater side has the greater angle opposite it, and vice versa.
4. The sum of any two sides is greater than the third (triangle inequality).

**Worked example.** Can 3, 4, 8 form a triangle? 3 + 4 = 7 < 8, so no.

**Common errors**
- Checking only one pair of sides in the triangle inequality (check that the two smaller sides sum to more than the largest).

### 7.5 More criteria for congruence

**Rules.** RHS (also called RHS for right triangles): two right triangles are congruent if hypotenuse and one side are equal. Further proofs: the bisector of the vertical angle of an isosceles triangle bisects the base perpendicularly.

**Worked example.** In right △ABC and △PQR with hypotenuses AC = PR = 10 and AB = PQ = 6, RHS gives congruence; BC = QR = 8.

**Common errors**
- Using RHS for non-right triangles.

---

## Chapter 8 — Quadrilaterals

### 8.1 Properties of a parallelogram

**Definition.** A **parallelogram** is a quadrilateral in which both pairs of opposite sides are parallel.

**Key facts**
1. A diagonal divides a parallelogram into two congruent triangles.
2. Opposite sides are equal; opposite angles are equal; diagonals bisect each other.
3. Converse: a quadrilateral is a parallelogram if opposite sides are equal, or opposite angles are equal, or diagonals bisect each other, or one pair of opposite sides is equal and parallel.
4. Rectangle (all angles 90°, diagonals equal), rhombus (all sides equal, diagonals perpendicular), square (both), are special cases.
5. Angle sum of a quadrilateral = 360°.

**Worked example.** In parallelogram ABCD, ∠A = 70°, so ∠C = 70° and ∠B = ∠D = 110°.

**Common errors**
- Saying the diagonals of a parallelogram are equal (only in a rectangle).

> **🧠 Mnemonic — parallelogram tests**
> **"OPPO-D"**
> OPP sides equal
> OPP angles equal
> Diagonals bisect each other
> (plus: one pair equal and parallel)
> *Why it sticks:* opposite things equal, and diagonals share the cut.

### 8.2 The mid-point theorem

**Definition.** The line segment joining the mid-points of two sides of a triangle is **parallel to the third side and half of it**.

**Key facts**
1. Converse: a line through the mid-point of one side parallel to another side bisects the third side.
2. In △ABC, D, E mid-points of AB, AC: DE ∥ BC and DE = ½ BC.
3. Mid-points of the sides of a quadrilateral, taken in order, form a parallelogram.

**Worked example.** If BC = 12 cm, DE = 6 cm.

**Common errors**
- Applying the theorem when the points are not mid-points.

---

## Chapter 9 — Circles

### 9.1 Angle subtended by a chord at a point

**Definition.** A **chord** is a segment joining two points on a circle; the **angle subtended** at a point is the angle formed by joining that point to the ends of the chord.

**Key facts**
1. Equal chords subtend equal angles at the centre.
2. Conversely, chords subtending equal angles at the centre are equal.

**Worked example.** Chords AB = CD, ∠AOB = 80° → ∠COD = 80°.

**Common errors**
- Assuming equality at a point on the circle rather than at the centre.

### 9.2 Perpendicular from the centre to a chord

**Key facts**
1. The perpendicular from the centre to a chord bisects the chord.
2. The line joining the centre to the mid-point of a chord is perpendicular to the chord.
3. Pythagoras: r² = d² + (c/2)², with d the distance from the centre, c the chord length.

**Worked example.** r = 5 cm, chord 8 cm: d² = 25 − 16 = 9, d = 3 cm.

**Common errors**
- Using the full chord length instead of half in the right triangle.

### 9.3 Equal chords and their distances from the centre

**Key facts**
1. Equal chords of a circle are equidistant from the centre.
2. Chords equidistant from the centre are equal.
3. A larger chord is nearer to the centre; the diameter (longest chord) passes through the centre.

**Worked example.** Two chords each 6 cm in a circle of r = 5 cm are 4 cm from the centre.

**Common errors**
- Thinking longer chords are farther from the centre.

### 9.4 Angle subtended by an arc

**Key facts**
1. The angle subtended by an arc at the centre is **twice** that at any point on the remaining part of the circle.
2. Angles in the same segment are equal.
3. An angle in a semicircle is a right angle.
4. If a segment AB subtends equal angles at two points on the same side, the four points are concyclic.

**Worked example.** Arc subtends 100° at the centre → 50° at the circumference.

**Common errors**
- Using the doubling rule for two points on the circumference.

> **🧠 Mnemonic — circle angle theorems**
> **"Centre Doubles, Same Segment Same, Semi is 90"**
> Centre Doubles — angle at centre = 2 × angle at circumference
> Same Segment Same — angles in the same segment equal
> Semi is 90 — angle in a semicircle = 90°
> *Why it sticks:* three short phrases for the three outcomes.

### 9.5 Cyclic quadrilaterals

**Definition.** A **cyclic quadrilateral** has all four vertices on a circle.

**Key facts**
1. Opposite angles sum to 180°.
2. Converse: if opposite angles sum to 180°, the quadrilateral is cyclic.
3. An exterior angle equals the interior opposite angle.

**Worked example.** ∠A = 75° → ∠C = 105°.

**Common errors**
- Applying the property to a quadrilateral whose vertices are not concyclic.

---

## Chapter 10 — Heron's Formula

### 10.1 Area of a triangle using Heron's formula

**Definition.** **Heron's formula** gives the area of a triangle from its three sides a, b, c without needing the height.

**Rules**
1. s = (a + b + c)/2 (semi-perimeter).
2. Area = √[s(s − a)(s − b)(s − c)] square units.
3. Equilateral triangle: Area = (√3/4) a². Isosceles with equal sides a and base b: ¼ b √(4a² − b²).
4. Quadrilateral: split by a diagonal into two triangles.

**Worked example.** Sides 13, 14, 15: s = 21; area = √(21 × 8 × 7 × 6) = √7056 = 84 cm².

**Common errors**
- Using s = a + b + c.
- Forgetting the square root at the end.
- Mixed units.

> **🧠 Mnemonic — Heron's formula**
> **"S-S-A-B-C"**
> S — s (the semi-perimeter first)
> S-a, S-b, S-c — then multiply s with each (s − a)(s − b)(s − c)
> Root — square-root the product
> *Why it sticks:* the formula reads as "s times s-minus-each-side, then root".

---

## Chapter 11 — Surface Areas and Volumes

### 11.1 Surface area of a right circular cone

**Definition.** A **right circular cone** has a circular base and an apex directly over the centre; **slant height** l = √(r² + h²).

**Rules**
1. Curved surface area (CSA) = πrl.
2. Total surface area (TSA) = πr(l + r).

**Worked example.** r = 7 cm, h = 24 cm: l = 25; CSA = (22/7)(7)(25) = 550 cm²; TSA = 22 × 32 = 704 cm².

**Common errors**
- Using h instead of l in CSA.

### 11.2 Surface area of a sphere

**Definition.** A **sphere** is the set of all points at a fixed distance r from a centre.

**Rules**
1. Surface area = 4πr².
2. Hemisphere: CSA = 2πr²; TSA = 3πr².

**Worked example.** r = 7 cm: 4 × (22/7) × 49 = 616 cm².

**Common errors**
- Using 2πr² for a full sphere.

### 11.3 Volume of a right circular cone

**Rules.** V = ⅓ πr²h (one-third of the cylinder on the same base and height).

**Worked example.** r = 3, h = 7: V = ⅓ × (22/7) × 9 × 7 = 66 cm³.

**Common errors**
- Forgetting the 1/3.

### 11.4 Volume of a sphere

**Rules.** V = (4/3)πr³; hemisphere V = (2/3)πr³.

**Worked example.** r = 3 cm: (4/3)(22/7)(27) = 113.14 cm³ (approx).

**Common errors**
- Using r² instead of r³.

> **🧠 Mnemonic — solids formulae**
> **"Cone is a third; Sphere is four-thirds"**
> Cone — ⅓πr²h; CSA πrl
> Sphere — 4πr² area; (4/3)πr³ volume
> Hemisphere — 2πr² curved; (2/3)πr³ volume
> *Why it sticks:* cone is a third of its cylinder; sphere "4" appears in both formulae.

---

## Chapter 12 — Statistics

### 12.1 Graphical representation of data

**Definition.** **Statistics** deals with collection, presentation and interpretation of data; **graphical representation** shows data visually.

**Key facts**
1. **Bar graph:** equal-width bars with gaps; height ∝ frequency.
2. **Histogram:** continuous classes, bars touch; with unequal widths use adjusted frequency = (class frequency ÷ class width) × minimum class width.
3. **Frequency polygon:** join mid-points of the class tops; ends touch the x-axis at imaginary classes.
4. Class mark = (upper limit + lower limit)/2.
5. Class size = upper limit − lower limit.

**Worked example.** Class 10–20 has frequency 8; class mark = 15; plot (15, 8) for the polygon.

**Common errors**
- Leaving gaps between bars of a histogram.
- Using unadjusted frequencies for unequal class widths.

> **🧠 Mnemonic — bar graph vs histogram**
> **"Bars have gaps; Histograms hug"**
> Bar graph — separate bars (categories)
> Histogram — touching bars (continuous classes)
> *Why it sticks:* a gap means separate categories; touching means continuous.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | nested number sets | "No Wonder Zebras Quietly Run" | N — Natural; W — Whole; Z — Integers (German *Zahlen*); Q — Rational (quotient); R — Real |
| 2 | decimal type vs number type | "Stop or Repeat = Rational; Never = Irrational" | Stop — terminating decimal, rational; Repeat — recurring decimal, rational; Never (no end, no pattern) — irrational |
| 3 | laws of exponents | "Multiply — Add; Power of power — Multiply; Divide — Subtract" | Same base, multiply — add powers; Power raised to power — multiply powers; Same base, divide — subtract powers |
| 4 | names by degree | "Constant, Linear, Quadratic, Cubic — 0, 1, 2, 3" | 0 — constant; 1 — linear; 2 — quadratic; 3 — cubic |
| 5 | sum and difference of cubes sign pattern | "SOAP" | S — Same sign as the original (first bracket); O — Opposite sign (middle term of second bracket); AP — Always Positive (last term of second bracket) |
| 6 | quadrant signs | "Plus-Plus, Minus-Plus, Minus-Minus, Plus-Minus: PP MP MM PM" | I — (+, +); II — (−, +); III — (−, −); IV — (+, −) |
| 7 | five postulates in order | "Join, Extend, Circle, Right, Parallel" | Join — line through any two points; Extend — produce a line segment indefinitely; Circle — draw with any centre and radius; Right — all right angles are equal; Parallel — the fifth (parallel) postulate |
| 8 | complementary vs supplementary | "C comes before S; 90 comes before 180" | C — Complementary — 90°; S — Supplementary — 180° |
| 9 | which pairs are equal (parallel lines) | "F = Equal, Z = Equal, C = 180" | F-shape — corresponding angles equal; Z-shape — alternate interior angles equal; C-shape — co-interior (same side) angles sum 180° |
| 10 | valid congruence tests | "SAS, ASA, AAS, SSS, RHS" — never SSA or AAA | S — Side, A — Angle, R — Right angle, H — Hypotenuse; Five valid combinations: SAS, ASA, AAS, SSS, RHS; Invalid: SSA (non-right) and AAA |
| 11 | parallelogram tests | "OPPO-D" | OPP sides equal; OPP angles equal; Diagonals bisect each other; (plus: one pair equal and parallel) |
| 12 | circle angle theorems | "Centre Doubles, Same Segment Same, Semi is 90" | Centre Doubles — angle at centre = 2 × angle at circumference; Same Segment Same — angles in the same segment equal; Semi is 90 — angle in a semicircle = 90° |
| 13 | Heron's formula | "S-S-A-B-C" | S — s (the semi-perimeter first); S-a, S-b, S-c — then multiply s with each (s − a)(s − b)(s − c); Root — square-root the product |
| 14 | solids formulae | "Cone is a third; Sphere is four-thirds" | Cone — ⅓πr²h; CSA πrl; Sphere — 4πr² area; (4/3)πr³ volume; Hemisphere — 2πr² curved; (2/3)πr³ volume |
| 15 | bar graph vs histogram | "Bars have gaps; Histograms hug" | Bar graph — separate bars (categories); Histogram — touching bars (continuous classes) |

---

## Sources

- NCERT, Mathematics Textbook for Class IX (chapters 1-12 as listed in the syllabus)
- NCERT Exemplar and standard Class IX results as taught in UP Board schools
- Parent syllabus: `01-School/Class-09/State/UP-Uttar-Pradesh/UP_Class-09.md` (§3.2)
- UPMSP — https://upmsp.edu.in/ (syllabus PDFs not opened; see parent file flag)
