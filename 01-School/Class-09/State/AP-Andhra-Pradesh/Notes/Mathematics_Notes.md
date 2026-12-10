---
notes_for: school|AP|Class-09
board: BSEAP
level: Class 9 (Secondary)
subject: Mathematics
textbook: SCERT-AP Class 9 Mathematics (bilingual, NCERT-adapted)
session: 2026-27
units_covered: 15
last_written: 2026-10-06
---

# AP (BSEAP) Class 9 — Mathematics: Complete Study Notes

*Based on the syllabus in `../AP_Class-09.md` · Textbook: SCERT-AP Class 9 Mathematics (bilingual, NCERT-adapted)*

## How to use these notes

Each unit of §3.4 of the syllabus is a `##` section; each listed sub-topic is a `###`. Mnemonics are marked 🧠 and collected at the end. Chapter order in the state textbook may differ slightly from the syllabus table; these notes follow the syllabus table.

---

## Unit 1 — Real Numbers / Number Systems

### 1.1 Irrational numbers

**Definition.** A **rational number** can be written as p/q with p, q integers, q ≠ 0. An **irrational number** cannot be written in that form.

**Key facts**
1. Examples of irrationals: √2, √3, √5, π.
2. Rationals ∪ irrationals = **real numbers (R)**; every real number has a unique point on the number line.
3. Sum/difference of a rational and an irrational is irrational. Product/quotient of a non-zero rational and an irrational is irrational.
4. Sum or product of two irrationals may be rational or irrational: √2 × √2 = 2 (rational), √2 + √3 is irrational.
5. Between any two real numbers there are infinitely many rationals and irrationals.

**Worked example.** Locate √2 on the number line: draw a unit square on [0,1]; its diagonal is √(1²+1²) = √2. With compass centre 0, radius = diagonal, mark the arc on the line. For √3 build a right triangle with legs √2 and 1 (hypotenuse √3), and so on (square-root spiral).

**Common errors**
- Treating 22/7 as π. π is irrational; 22/7 is only an approximation.
- Thinking a non-terminating decimal is always irrational (0.333… = 1/3 is rational).

> **🧠 Mnemonic — number-set nesting**
> **"N W Z Q R"**
> N — Natural, W — Whole, Z — Integers, Q — Rational, R — Real
> *Why it sticks:* each set sits inside the next, like Russian dolls; irrationals live outside Q but inside R.

### 1.2 Decimal expansions

**Definition.** A rational number has a decimal expansion that is **terminating** or **non-terminating recurring**; an irrational has a **non-terminating non-recurring** expansion.

**Key facts**
1. If q (in lowest terms) has only prime factors 2 and/or 5, p/q terminates (e.g. 7/8 = 0.875).
2. Otherwise it recurs (1/7 = 0.142857 repeating).
3. Converting 0.xyxy… (pure recurring) : multiply by 100 and subtract.

**Worked example.** Express 0.6666… = x as p/q. 10x = 6.666…; 10x − x = 6 ⇒ 9x = 6 ⇒ x = 2/3.
For 0.3535…: 100x = 35.35…; 99x = 35 ⇒ x = 35/99.

**Common errors**
- Multiplying by 10 when the repeating block has two digits (use 100).
- Saying 0.101001000… is rational: it never repeats, so it is irrational.

### 1.3 Operations on real numbers

**Rules** (a, b positive reals)
1. √(ab) = √a · √b
2. √(a/b) = √a / √b
3. (√a + √b)(√a − √b) = a − b
4. (a + √b)(a − √b) = a² − b

**Worked example.** (3 + √7)(3 − √7) = 9 − 7 = 2.
(√5 + √2)² = 5 + 2 + 2√10 = 7 + 2√10.

**Common errors**: writing √a + √b = √(a+b). It is false (√4 + √9 = 5 ≠ √13).

### 1.4 Laws of exponents for real numbers

**Rules** (a > 0; p, q rational)
1. a^p · a^q = a^(p+q)
2. (a^p)^q = a^(pq)
3. a^p / a^q = a^(p−q)
4. a^p · b^p = (ab)^p
5. a^(1/n) = n-th root of a; a^(−n) = 1/a^n; a^0 = 1.

**Worked example.** Simplify 8^(2/3) = (8^(1/3))² = 2² = 4. And 16^(−3/4) = 1/(16^(3/4)) = 1/2³ = 1/8.

**Common errors**: multiplying the bases when the exponents are added, e.g. 2³·2⁴ ≠ 4⁷; it is 2⁷.

> **🧠 Mnemonic — exponent laws**
> **"Multiply → Add, Divide → Subtract, Power of power → Multiply"**
> *Why it sticks:* the operation level drops by one rung (× becomes +, ÷ becomes −, power becomes ×).

### 1.5 Rationalisation

**Definition.** **Rationalising** means multiplying numerator and denominator by a suitable expression (the **conjugate**) to make the denominator rational.

**Rules**
- 1/√a = √a / a
- 1/(a + √b) = (a − √b)/(a² − b)
- 1/(√a + √b) = (√a − √b)/(a − b)

**Worked example.** Rationalise 1/(2 + √3). Multiply by (2 − √3)/(2 − √3): numerator 2 − √3; denominator 4 − 3 = 1. Answer 2 − √3.

**Common errors**: multiplying only the denominator, or using the same sign (2 + √3) instead of the conjugate.

---

## Unit 2 — Polynomials

### 2.1 Zeroes

**Definition.** A **polynomial** in x is an expression Σ aₙxⁿ with whole-number powers. A **zero** of p(x) is a number c with p(c) = 0. **Degree** is the highest power.

**Key facts**
1. Degree 1: linear; 2: quadratic; 3: cubic.
2. A linear polynomial ax + b has exactly one zero: −b/a.
3. A non-zero constant has no zero; the zero polynomial has degree undefined.
4. A polynomial of degree n has at most n zeroes.

**Worked example.** p(x) = x² − 5x + 6. p(2) = 4 − 10 + 6 = 0 ⇒ 2 is a zero; p(3) = 9 − 15 + 6 = 0 ⇒ 3 is a zero.

**Common errors**: calling 1/x or √x a polynomial (powers must be whole numbers).

### 2.2 Remainder and factor theorems

**Rules**
- **Remainder theorem.** If p(x) is divided by (x − a), the remainder is p(a).
- **Factor theorem.** (x − a) is a factor of p(x) iff p(a) = 0.
- For (ax − b), use p(b/a).

**Worked example.** Remainder when x³ + 3x² + 3x + 1 is divided by x + 2: p(−2) = −8 + 12 − 6 + 1 = −1.
Is x − 1 a factor of x³ − 1? p(1) = 0 ⇒ yes.

**Common errors**: evaluating p(2) for divisor (x + 2); the correct value is p(−2).

### 2.3 Factorisation

**Method.** (i) take out common factors; (ii) group; (iii) split the middle term of ax² + bx + c into two terms whose sum is b and product is ac; (iv) use identities; (v) for cubics, find one zero by trial (factors of the constant term) and divide.

**Worked example.** Factorise 6x² + 5x − 6. ac = −36, b = 5 ⇒ 9 and −4. 6x² + 9x − 4x − 6 = 3x(2x + 3) − 2(2x + 3) = (2x + 3)(3x − 2).

**Cubic.** x³ − 23x² + 142x − 120: p(1) = 0 ⇒ (x − 1) factor; quotient x² − 22x + 120 = (x − 10)(x − 12).

**Common errors**: sign slips while splitting the middle term; stopping before the factors are fully irreducible.

### 2.4 Algebraic identities

**Rules**
1. (a + b)² = a² + 2ab + b²
2. (a − b)² = a² − 2ab + b²
3. a² − b² = (a + b)(a − b)
4. (x + a)(x + b) = x² + (a + b)x + ab
5. (a + b + c)² = a² + b² + c² + 2ab + 2bc + 2ca
6. (a + b)³ = a³ + b³ + 3ab(a + b)
7. (a − b)³ = a³ − b³ − 3ab(a − b)
8. a³ + b³ = (a + b)(a² − ab + b²); a³ − b³ = (a − b)(a² + ab + b²)
9. a³ + b³ + c³ − 3abc = (a + b + c)(a² + b² + c² − ab − bc − ca); if a + b + c = 0 then a³ + b³ + c³ = 3abc.

**Worked example.** 103³ = (100 + 3)³ = 10⁶ + 3·10⁴·3 + 3·100·9 + 27 = 1,000,000 + 90,000 + 2,700 + 27 = 1,092,727.

**Common errors**: dropping the middle term 2ab in (a + b)²; wrong sign in a³ − b³'s second factor.

> **🧠 Mnemonic — sum/difference of cubes signs**
> **"SOAP"**
> S — Same sign as the cube in the first bracket
> O — Opposite sign in the middle of the second bracket
> A — Always Positive last term
> *Why it sticks:* a³ + b³ = (a + b)(a² − ab + b²): same, opposite, always positive.

---

## Unit 3 — Coordinate Geometry

### 3.1 Cartesian plane

**Definition.** Two perpendicular number lines, the **x-axis** (horizontal) and **y-axis** (vertical), meet at the **origin O(0,0)**. They divide the plane into four **quadrants**.

**Key facts**
1. A point is (x, y): x = abscissa, y = ordinate.
2. Quadrants: I (+,+), II (−,+), III (−,−), IV (+,−), numbered anticlockwise.
3. Points on the x-axis have y = 0; on the y-axis x = 0.
4. (a, b) ≠ (b, a) unless a = b.

**Worked example.** (−3, 5) lies in quadrant II; (4, 0) lies on the +x-axis.

**Common errors**: reading the ordinate first; calling the axes quadrants' members.

> **🧠 Mnemonic — quadrant signs**
> **"PP, MP, MM, PM"**
> I — Plus, Plus; II — Minus, Plus; III — Minus, Minus; IV — Plus, Minus (x-sign first, y-sign second)
> *Why it sticks:* go anticlockwise; x flips first, then y, then x flips back.

### 3.2 Plotting points

**Method.** (1) Draw axes and choose a uniform scale; (2) from the origin move x units horizontally (right if +, left if −); (3) from there move y units vertically; (4) mark and label.

**Worked example.** Plot A(2, 3), B(−2, 3), C(−2, −3), D(2, −3). Joining them gives a rectangle of length 4 and breadth 6.

**Common errors**: using different scales on the two axes without saying so; plotting (x, y) as (y, x).

---

## Unit 4 — Linear Equations in Two Variables

### 4.1 Solutions

**Definition.** A **linear equation in two variables** has the form ax + by + c = 0 with a, b not both zero. A **solution** is a pair (x, y) satisfying it.

**Key facts**
1. It has infinitely many solutions.
2. Each solution is a point on a straight line.
3. x = k is a line parallel to the y-axis; y = k is parallel to the x-axis.

**Worked example.** Is (2, 3) a solution of 2x + 3y = 13? 4 + 9 = 13 ✓. Find y if x = 5 in x + y = 8: y = 3.

**Common errors**: believing there is a single solution (that is for a *pair* of equations).

### 4.2 Graphs

**Method.** Find at least 3 solutions (the third is a check), plot, join with a straight line extended both ways.

**Worked example.** Graph y = 2x: points (0,0), (1,2), (−1,−2). The line passes through the origin; any equation y = mx does.

**Common errors**: joining with a ruler only between plotted points; not extending arrowheads; miscalculating a point and drawing a bent line.

---

## Unit 5 — Introduction to Euclid's Geometry

### 5.1 Axioms

**Definition.** **Axioms** (common notions) are assumptions used throughout mathematics, not only geometry.

**Key facts** (Euclid's axioms)
1. Things equal to the same thing are equal to one another.
2. If equals are added to equals, the wholes are equal.
3. If equals are subtracted from equals, the remainders are equal.
4. Things which coincide with one another are equal to one another.
5. The whole is greater than the part.
6. Things which are double of the same things are equal to one another.
7. Things which are halves of the same things are equal to one another.

**Worked example.** If AB = CD, then AB + BC = CD + BC by Axiom 2, so AC = BD.

**Common errors**: confusing axioms (general) with postulates (geometry-specific).

### 5.2 Postulates

**Key facts** (Euclid's five postulates)
1. A straight line may be drawn from any point to any other point.
2. A terminated line can be produced indefinitely.
3. A circle can be drawn with any centre and any radius.
4. All right angles are equal to one another.
5. If a straight line falling on two straight lines makes the interior angles on one side together less than two right angles, the two lines, if produced indefinitely, meet on that side.

Also: **Playfair's axiom** (equivalent to Postulate 5): through a point not on a line there is exactly one line parallel to the given line. **Theorem** = a statement proved from axioms/postulates.

**Common errors**: thinking Postulate 5 is trivial; it is the parallel postulate and led to non-Euclidean geometry.

> **🧠 Mnemonic — five postulates**
> **"Join, Extend, Circle, Right, Parallel"**
> J — join any two points; E — extend a line; C — draw a circle; R — right angles are equal; P — parallel postulate
> *Why it sticks:* the first letters follow the order JECRP, "Just Eat Cake, Really, Please".

---

## Unit 6 — Lines & Angles

### 6.1 Angle pairs

**Definitions.** **Complementary** angles sum to 90°; **supplementary** to 180°. **Adjacent angles** share a vertex and a common arm and lie on opposite sides of it. A **linear pair** is two adjacent angles whose non-common arms form a line. **Vertically opposite angles** are formed when two lines intersect.

**Key facts**
1. Linear pair axiom: angles of a linear pair sum to 180°.
2. Vertically opposite angles are equal (theorem).
3. Angles around a point sum to 360°.

**Worked example.** Lines AB and CD meet at O; ∠AOC = 3x, ∠BOC = 2x + 20°... linear pair: 3x + 2x + 20 = 180 ⇒ x = 32°, so ∠AOC = 96°; ∠BOD = 96° (vertically opposite).

**Common errors**: calling any two adjacent angles a linear pair (their outer arms must form a straight line).

> **🧠 Mnemonic — complementary vs supplementary**
> **"C comes before S, 90 before 180"**
> C — Complementary = 90° (Corner); S — Supplementary = 180° (Straight)
> *Why it sticks:* alphabetical order matches numerical order.

### 6.2 Parallel lines

**Rules.** For a transversal cutting parallel lines: corresponding angles equal; alternate interior angles equal; interior angles on the same side sum to 180°. Converses also hold and prove lines parallel. Lines parallel to the same line are parallel to each other.

**Worked example.** Parallel lines cut by a transversal; one interior angle is 65°. Alternate interior = 65°; co-interior (same side) = 115°.

**Common errors**: using these properties when the lines are not known to be parallel.

### 6.3 Triangle angle properties

**Rules**
1. Angle sum of a triangle = 180°.
2. Exterior angle = sum of the two interior opposite angles.

**Worked example.** Angles of a triangle are in the ratio 2 : 3 : 4. Each part = 180/9 = 20°; angles 40°, 60°, 80°.

**Common errors**: taking the exterior angle as equal to just one interior angle.

---

## Unit 7 — Triangles

### 7.1 Congruence criteria

**Definition.** Two triangles are **congruent** if they have the same shape and size; corresponding parts are equal (CPCT).

**Rules.** SAS (two sides and included angle); ASA; AAS; SSS; RHS (right angle, hypotenuse, one side). AAA and SSA are *not* criteria.

**Worked example.** In triangle ABC with AB = AC, D is midpoint of BC. AB = AC, BD = DC, AD common ⇒ △ABD ≅ △ACD by SSS ⇒ ∠B = ∠C (CPCT).

**Common errors**: using SSA; writing vertices in the wrong order in the congruence statement.

> **🧠 Mnemonic — valid congruence tests**
> **"SAS, ASA, AAS, SSS, RHS — no donkey (ASS) allowed"**
> Pattern ASS (= SSA) and AAA are invalid.
> *Why it sticks:* the banned pattern is the silly one, so you remember what to avoid.

### 7.2 Properties

**Key facts**
1. Angles opposite equal sides are equal; sides opposite equal angles are equal (isosceles triangle theorem and converse).
2. Each angle of an equilateral triangle is 60°.
3. Medians, altitudes in an isosceles triangle from the apex coincide with the angle bisector and perpendicular bisector of the base.

**Worked example.** In an isosceles triangle with vertex angle 40°, base angles = (180 − 40)/2 = 70°.

**Common errors**: assuming the apex altitude bisects the base in a scalene triangle.

### 7.3 Inequalities

**Rules**
1. If two sides are unequal, the angle opposite the longer side is larger, and conversely.
2. The sum of any two sides of a triangle is greater than the third.
3. The perpendicular is the shortest segment from a point to a line.

**Worked example.** Can 3, 4, 8 form a triangle? 3 + 4 = 7 < 8 ⇒ no.

**Common errors**: checking only one pair of sides; the smaller two sum must exceed the largest.

---

## Unit 8 — Quadrilaterals

### 8.1 Parallelogram theorems

**Definition.** A **parallelogram** has both pairs of opposite sides parallel.

**Key facts**
1. A diagonal divides it into two congruent triangles.
2. Opposite sides equal; opposite angles equal; diagonals bisect each other.
3. Converses: a quadrilateral is a parallelogram if opposite sides are equal, or opposite angles are equal, or diagonals bisect each other, or one pair of opposite sides is equal and parallel.
4. Rectangle: parallelogram with a right angle (diagonals equal). Rhombus: all sides equal (diagonals bisect at right angles). Square: both.

**Worked example.** Adjacent angles of a parallelogram are in ratio 2 : 3: sum 180° so angles 72° and 108°.

**Common errors**: saying diagonals of every parallelogram are equal or perpendicular.

### 8.2 Mid-point theorem

**Rules.** The segment joining the midpoints of two sides of a triangle is parallel to the third side and equal to half of it. Converse: a line through the midpoint of one side parallel to another side bisects the third side.

**Worked example.** In △ABC, D and E are midpoints of AB and AC and BC = 10 cm ⇒ DE = 5 cm and DE ∥ BC.

**Common errors**: using the theorem when only one endpoint is a midpoint.

---

## Unit 9 — Areas of Parallelograms & Triangles

### 9.1 Same-base / same-parallels results

**Rules**
1. Parallelograms on the same base and between the same parallels have equal area.
2. Area of parallelogram = base × height.
3. Triangles on the same base and between the same parallels have equal area.
4. A triangle and a parallelogram on the same base and between the same parallels: area(triangle) = ½ area(parallelogram).
5. A median divides a triangle into two triangles of equal area.

**Worked example.** Parallelogram ABCD with base 12 cm, height 5 cm has area 60 cm²; triangle on AB with apex on CD has area 30 cm².

**Common errors**: using the slant side instead of the perpendicular height; applying the results when the figures are not between the same parallels.

---

## Unit 10 — Circles

### 10.1 Chords

**Definition.** A **chord** joins two points of a circle; the longest chord is the diameter.

**Key facts**
1. Equal chords subtend equal angles at the centre (and converse).
2. The perpendicular from the centre to a chord bisects it; the line from the centre to a chord's midpoint is perpendicular to it.
3. Equal chords are equidistant from the centre (and converse).
4. Exactly one circle passes through three non-collinear points.

**Worked example.** Chord 16 cm in a circle of radius 10 cm: half-chord 8, distance from centre = √(100 − 64) = 6 cm.

**Common errors**: forgetting to halve the chord before using Pythagoras.

### 10.2 Arcs

**Key facts**
1. An arc's angle at the centre = its degree measure.
2. The angle subtended by an arc at the centre is double that at any point on the remaining circle.
3. Angles in the same segment are equal; the angle in a semicircle is 90°.

**Worked example.** An arc subtends 80° at the centre ⇒ 40° at the circumference.

**Common errors**: applying the double-angle rule to a point on the minor arc side.

### 10.3 Cyclic quadrilaterals

**Rules.** Opposite angles of a cyclic quadrilateral sum to 180°. Converse: if a pair of opposite angles of a quadrilateral sums to 180°, it is cyclic. An exterior angle equals the interior opposite angle.

**Worked example.** In cyclic ABCD, ∠A = 85° ⇒ ∠C = 95°.

**Common errors**: using the property for a quadrilateral not inscribed in a circle; a parallelogram is cyclic only if it is a rectangle.

> **🧠 Mnemonic — circle theorems**
> **"Centre Doubles, Semicircle Square, Cyclic Straight"**
> Centre angle = 2 × circumference angle; semicircle angle = 90° (a square corner); cyclic opposite angles = 180° (a straight angle)
> *Why it sticks:* each theorem is tied to a familiar shape or angle.

---

## Unit 11 — Constructions

### 11.1 Bisectors

**Method (angle bisector).** With the vertex as centre draw an arc cutting both arms at P and Q; with P and Q as centres and equal radius (> ½PQ) draw arcs meeting at R; join vertex to R.
**Perpendicular bisector of AB.** Arcs of equal radius (> ½AB) from A and B above and below; join their intersections.

**Worked example.** To make a 60° angle: draw an arc of any radius from O to cut the ray at P; with the same radius and centre P cut the arc at Q; ∠POQ = 60°. Bisecting ∠POQ gives 30°.

**Common errors**: changing the compass width between arcs; faint arcs erased (keep construction marks).

### 11.2 Triangles with given conditions

**Method.** Construct a triangle given (i) base, sum of the other two sides and one base angle; (ii) base, difference of the other two sides and one base angle; (iii) perimeter and two base angles. Each uses a suitable auxiliary point on the extended base and a perpendicular bisector.

**Worked example (i).** Base BC = 5 cm, ∠B = 60°, AB + AC = 8 cm. Draw BC; at B draw ray at 60°; cut BD = 8 cm on it; join DC; draw the perpendicular bisector of DC meeting BD at A. Then AD = AC so AB + AC = 8 cm.

**Common errors**: not justifying the construction (steps of construction + proof are often asked for).

---

## Unit 12 — Heron's Formula

### 12.1 Area applications

**Rule.** Area of a triangle with sides a, b, c = √[s(s − a)(s − b)(s − c)], where s = (a + b + c)/2 is the semi-perimeter.

**Key facts**
1. Equilateral side a: area = (√3/4)a². Isosceles with equal sides a, base b: area = (b/4)√(4a² − b²).
2. For a quadrilateral, split along a diagonal into two triangles.

**Worked example.** Sides 13, 14, 15: s = 21; area = √(21·8·7·6) = √7056 = 84 cm².

**Common errors**: using perimeter in place of s; forgetting the square root.

> **🧠 Mnemonic — Heron's formula**
> **"S-S-S-S under a root"**
> Area = √[ s (s−a) (s−b) (s−c) ]
> *Why it sticks:* four S-terms inside one root.

---

## Unit 13 — Surface Areas & Volumes

### 13.1 Cone, sphere, hemisphere (with cylinder/cuboid revision)

**Rules** (r radius, h height, l slant height, l² = r² + h²)
| Solid | CSA | TSA | Volume |
|---|---|---|---|
| Cuboid (l, b, h) | 2h(l + b) | 2(lb + bh + hl) | lbh |
| Cube (a) | 4a² | 6a² | a³ |
| Cylinder | 2πrh | 2πr(r + h) | πr²h |
| Cone | πrl | πr(r + l) | ⅓πr²h |
| Sphere | — | 4πr² | (4/3)πr³ |
| Hemisphere | 2πr² | 3πr² | (2/3)πr³ |

**Worked example.** Cone r = 7 cm, h = 24 cm: l = √(49 + 576) = 25; CSA = (22/7)·7·25 = 550 cm²; volume = ⅓·(22/7)·49·24 = 1232 cm³.

**Common errors**: using h instead of l in CSA of a cone; forgetting the base in the TSA of a hemisphere (3πr²).

> **🧠 Mnemonic — volume fractions**
> **"Cone is a third, Hemisphere two-thirds, Sphere four-thirds"**
> ⅓πr²h, (2/3)πr³, (4/3)πr³
> *Why it sticks:* 1, 2, 4 thirds, doubling each time as shapes grow.

---

## Unit 14 — Statistics

### 14.1 Presentation of data

**Definition.** **Raw data** is unorganised; a **frequency distribution table** groups it with tally marks. **Range** = max − min. Class width = upper limit − lower limit.

**Worked example.** Marks: 4, 6, 4, 8, 6, 4 → 4 (freq 3), 6 (2), 8 (1).

**Common errors**: overlapping class intervals; use exclusive classes (10–20, 20–30) with the upper limit excluded.

### 14.2 Histograms

**Method.** Draw class intervals on the x-axis, frequencies on the y-axis; adjacent rectangles with no gaps. For unequal class widths, adjust height: (frequency ÷ width) × minimum class width.

**Common errors**: leaving gaps between bars (that is a bar graph).

### 14.3 Frequency polygons

**Method.** Plot (class mark, frequency); join by line segments; close by adding classes of frequency 0 at both ends. Class mark = (lower + upper)/2.

### 14.4 Mean / median / mode of ungrouped data

**Rules**
1. Mean = Σx / n.
2. Median: arrange in order; odd n → middle value; even n → average of the n/2-th and (n/2 + 1)-th.
3. Mode: most frequent value.

**Worked example.** Data 3, 5, 7, 7, 9, 11: mean = 42/6 = 7; median = (7 + 7)/2 = 7; mode = 7.

**Common errors**: finding the median without sorting.

> **🧠 Mnemonic — averages**
> **"Mean = Mathematical, Median = Middle, Mode = Most"**
> *Why it sticks:* the first letters match the meaning.

---

## Unit 15 — Probability

### 15.1 Empirical probability

**Definition.** **Empirical (experimental) probability** of an event E = (number of trials in which E happened) / (total number of trials).

**Key facts**
1. 0 ≤ P(E) ≤ 1; certain event = 1; impossible event = 0.
2. P(E) + P(not E) = 1.
3. More trials ⇒ the estimate stabilises.

**Worked example.** A coin tossed 1000 times gives 540 heads: P(head) = 540/1000 = 0.54; P(tail) = 0.46.

**Common errors**: giving a probability greater than 1; mixing it up with theoretical probability, which is not in this class.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Number sets | N W Z Q R | Natural, Whole, Integers, Rational, Real |
| 2 | Exponent laws | Multiply→Add... | × → +, ÷ → −, power of power → × |
| 3 | Cube factorisation | SOAP | Same, Opposite, Always Positive |
| 4 | Quadrant signs | PP, MP, MM, PM | signs of (x, y) in quadrants I–IV |
| 5 | Euclid's postulates | Join, Extend, Circle, Right, Parallel | the five postulates |
| 6 | Complementary/supplementary | C before S | 90° before 180° |
| 7 | Congruence | SAS ASA AAS SSS RHS | valid criteria; SSA/AAA invalid |
| 8 | Circle theorems | Centre Doubles... | 2×, 90°, 180° |
| 9 | Heron | S-S-S-S | s, s−a, s−b, s−c |
| 10 | Solid volumes | ⅓, ⅔, 4/3 | cone, hemisphere, sphere |
| 11 | Averages | Mean/Median/Mode | Mathematical, Middle, Most |

---

## Sources

- SCERT-AP Class 9 Mathematics (bilingual, NCERT-adapted); NCERT Class 9 Mathematics for content parity.
- Parent syllabus: `../AP_Class-09.md`.

> ⚠️ Unverified — the state textbook's exact chapter sequence and whether it retains the "Introduction to Euclid's Geometry" and "Constructions" chapters in 2026-27 follow the syllabus file, not a checked textbook copy.
