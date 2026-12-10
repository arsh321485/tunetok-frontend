---
notes_for: school|LA|Class-09
board: CBSE (Ladakh government schools, affiliated 2022)
level: Class 9 (Secondary)
subject: Mathematics
textbook: Ganita Manjari Part 1 and Part 2 (NCERT, 2026-27)
session: 2026-27
mnemonic_count: 13
last_written: 2026-10-06
---

# Ladakh (CBSE) Class 9 — Mathematics: Complete Study Notes
*Based on the syllabus in `../LA_Class-09.md` §3.1 · Textbook: Ganita Manjari (NCERT, 2026-27)*

## How to use these notes
The syllabus §3.1 lists the Grade 9 curricular coverage as a sequence of topics (not a chapter list). Those topics are grouped here into five `##` units and each listed topic is its own `###`. Content is standard Grade 9 textbook level; it covers the Proficiency Level core. Advanced-Level extensions are marked as such. Mnemonics are in boxed Mnemonic blocks and collected at the end.

> ⚠️ Unverified — the chapter order of *Ganita Manjari* Part 1/Part 2 and the exact Proficiency/Advanced split could not be confirmed (see syllabus §3.1). These notes follow the syllabus topic order, not the book's contents page.

---

## Unit 1 — Number and Algebra

### 1.1 Number systems and irrational numbers

**Definition.** A **rational number** is one that can be written p/q with p, q integers and q ≠ 0. An **irrational number** cannot be written in that form. Rationals and irrationals together make the **real numbers (R)**.

**Key facts**
1. Examples of irrationals: √2, √3, √5, π.
2. Nesting of sets: N ⊂ W ⊂ Z ⊂ Q ⊂ R.
3. Every real number corresponds to exactly one point on the number line and vice versa.
4. Rational + irrational = irrational; non-zero rational × irrational = irrational.
5. Sum/product of two irrationals can be rational (√2 × √2 = 2) or irrational (√2 + √3).
6. Decimal expansion: rational ⇒ terminating or non-terminating recurring; irrational ⇒ non-terminating non-recurring.
7. p/q (lowest terms) terminates iff q has no prime factors other than 2 and 5.

**Rules**
Pure recurring decimal 0.ab̄ = ab/99; 0.ā = a/9. For mixed recurring, multiply to align the recurring block then subtract.

**Worked example.** Write 0.3535… as p/q. Let x = 0.3535…; 100x = 35.3535…; 100x − x = 35 ⇒ 99x = 35 ⇒ x = 35/99.
Locate √2: on the number line draw a unit square on [0,1]; its diagonal = √(1²+1²) = √2; with compass centre 0 mark the arc on the line.

**Common errors**
- Treating 22/7 as π (it is only an approximation).
- Calling every non-terminating decimal irrational (1/3 = 0.333… is rational).
- Multiplying by 10 when the recurring block has two digits (use 100).

> **🧠 Mnemonic — nesting of number sets**
> **N W Z Q R**
> N — Natural
> W — Whole
> Z — Integers (from German *Zahlen*)
> Q — Rational (Quotient)
> R — Real
> *Why it sticks:* each set sits inside the next like Russian dolls; irrationals live outside Q but inside R.

### 1.2 Exponents and surds

**Definition.** For a > 0 and integer n, aⁿ means a multiplied n times. A **surd** is an irrational root of a rational number, such as √2 or ∛5; the n-th root of a is written a^(1/n).

**Key facts**
1. a⁰ = 1 (a ≠ 0); a⁻ⁿ = 1/aⁿ.
2. a^(m/n) = (n-th root of a)ᵐ.
3. Rationalising means multiplying numerator and denominator by the **conjugate** so the denominator becomes rational.

**Rules** (a, b > 0; p, q rational)
1. aᵖ · aᵠ = aᵖ⁺ᵠ
2. aᵖ / aᵠ = aᵖ⁻ᵠ
3. (aᵖ)ᵠ = aᵖᵠ
4. aᵖ · bᵖ = (ab)ᵖ
5. √(ab) = √a·√b; √(a/b) = √a/√b
6. (√a + √b)(√a − √b) = a − b
7. 1/(√a + √b) = (√a − √b)/(a − b)

**Worked example.** Simplify 8^(2/3) = (8^(1/3))² = 2² = 4. Rationalise 1/(2 + √3): multiply by (2 − √3)/(2 − √3): numerator 2 − √3; denominator 4 − 3 = 1; answer 2 − √3.

**Common errors**
- Writing √a + √b = √(a+b) (√4 + √9 = 5 ≠ √13).
- 2³·2⁴ = 4⁷ (wrong — bases are not multiplied; it is 2⁷).
- Multiplying only the denominator while rationalising.

> **🧠 Mnemonic — laws of exponents**
> **M-A, D-S, P-M**
> M-A — Multiply the terms → Add the powers
> D-S — Divide the terms → Subtract the powers
> P-M — Power of a power → Multiply the powers
> *Why it sticks:* the operation drops one rung: × becomes +, ÷ becomes −, power becomes ×.

### 1.3 Polynomials and factorisation

**Definition.** A **polynomial** in x is an expression a₀ + a₁x + … + aₙxⁿ with whole-number powers; **degree** is the highest power. A **zero** of p(x) is a number c with p(c) = 0.

**Key facts**
1. Degree 1 = linear, 2 = quadratic, 3 = cubic.
2. A polynomial of degree n has at most n zeroes. ax + b has the zero −b/a.
3. **Remainder theorem:** dividing p(x) by (x − a) leaves remainder p(a).
4. **Factor theorem:** (x − a) is a factor of p(x) iff p(a) = 0.
5. 1/x and √x are not polynomials (power not a whole number).

**Rules (identities)**
1. (a + b)² = a² + 2ab + b²; (a − b)² = a² − 2ab + b²
2. a² − b² = (a + b)(a − b)
3. (x + a)(x + b) = x² + (a + b)x + ab
4. (a + b)³ = a³ + 3a²b + 3ab² + b³; (a − b)³ = a³ − 3a²b + 3ab² − b³
5. a³ + b³ = (a + b)(a² − ab + b²); a³ − b³ = (a − b)(a² + ab + b²)
6. a³ + b³ + c³ − 3abc = (a + b + c)(a² + b² + c² − ab − bc − ca); if a + b + c = 0 then a³ + b³ + c³ = 3abc.

**Worked example.** Factorise x³ − 2x² − x + 2. Try x = 1: 1 − 2 − 1 + 2 = 0, so (x − 1) is a factor. Divide: x³ − 2x² − x + 2 = (x − 1)(x² − x − 2) = (x − 1)(x − 2)(x + 1).
Remainder when p(x) = x³ + 3x² + 3x + 1 is divided by (x + 2): p(−2) = −8 + 12 − 6 + 1 = −1.

**Common errors**
- Using p(2) for the divisor (x + 2); the value is p(−2).
- Forgetting the sign pattern in a³ + b³ (the middle term is −ab).

> **🧠 Mnemonic — sign pattern of cube factorisation**
> **SOAP**
> S — Same sign as the cube expression (a³ ± b³ → (a ± b))
> O — Opposite sign in the middle of the quadratic factor
> AP — Always Positive last term (+b²)
> *Why it sticks:* a three-letter wash-up: Same, Opposite, Always Positive.

### 1.4 Linear equations in two variables

**Definition.** A **linear equation in two variables** has the form ax + by + c = 0 with a, b not both zero. A **solution** is an ordered pair (x, y) satisfying it.

**Key facts**
1. It has infinitely many solutions; each solution is a point on a straight line (its graph).
2. x = k is a line parallel to the y-axis; y = k is parallel to the x-axis.
3. Any point (x, y) satisfying the equation lies on the line, and any point on the line satisfies it.
4. y = mx passes through the origin.

**Worked example.** Draw 2x + y = 6. Table: x = 0 ⇒ y = 6; x = 3 ⇒ y = 0; x = 1 ⇒ y = 4. Plot (0,6), (3,0), (1,4); they are collinear; join to get the line. For the equation "the cost of a pen is twice a pencil", write x for pencil, y for pen: y = 2x.

**Common errors**
- Plotting only two points and not checking with a third.
- Reversing coordinates (writing (y, x)).

### 1.5 Coordinate geometry

**Definition.** The **Cartesian plane** is formed by the x-axis and y-axis meeting at the origin O (0, 0). A point is given as (x, y): **abscissa** x and **ordinate** y.

**Key facts**
1. The axes divide the plane into four quadrants I, II, III, IV, counter-clockwise from top right.
2. Signs: I (+,+); II (−,+); III (−,−); IV (+,−).
3. A point on the x-axis is (a, 0); on the y-axis (0, b).
4. Distance of (x, y) from the y-axis is |x|; from the x-axis is |y|.

**Worked example.** Locate (−3, 2): move 3 left and 2 up: quadrant II. Point (4, 0) lies on the x-axis.

**Common errors**
- Putting (2, 3) and (3, 2) at the same place (ordered pairs).
- Calling points on the axes quadrant points (they belong to no quadrant).

> **🧠 Mnemonic — signs in the four quadrants**
> **"Plus-Plus, Minus-Plus, Minus-Minus, Plus-Minus"**
> I — (+, +)
> II — (−, +)
> III — (−, −)
> IV — (+, −)
> *Why it sticks:* run an anticlockwise lap: after "both plus", x turns minus first, then y turns minus, then x recovers.

---

## Unit 2 — Geometry: Foundations

### 2.1 Introduction to Euclid's geometry and proof

**Definition.** **Euclid's geometry** builds all results logically from **definitions**, **axioms** (common notions, true in all of mathematics) and **postulates** (specific to geometry). A **theorem** is a statement proved from these.

**Key facts**
1. Euclid's common notions (axioms) include: things equal to the same thing are equal to one another; if equals are added to equals the wholes are equal; the whole is greater than the part; things which coincide are equal.
2. Five postulates; the fifth (parallel postulate): if a line falling on two lines makes interior angles on one side summing less than two right angles, the lines meet on that side.
3. Playfair's equivalent: through a point not on a line there passes exactly one line parallel to it.
4. Two distinct lines cannot have more than one point in common.
5. A **proof** is a chain of logical steps from known statements to the claim; a **conjecture** is an unproved statement.

**Worked example.** Prove that if AB = PQ and PQ = XY then AB = XY: both equal PQ, "things equal to the same thing are equal to one another", so AB = XY.

**Common errors**
- Confusing axioms with theorems (axioms are assumed, theorems are proved).
- Checking a claim with a few examples and calling it proved.

> **🧠 Mnemonic — Euclid's building blocks**
> **D-A-P-T**
> D — Definitions
> A — Axioms (common notions)
> P — Postulates
> T — Theorems
> *Why it sticks:* "Dear Aunt Pat, Thanks" — the order in which a proof is built, from raw terms to results.

### 2.2 Lines and angles

**Definition.** Two angles are **complementary** if they sum to 90°, **supplementary** if they sum to 180°. A **linear pair** is two adjacent angles whose non-common arms form a line.

**Key facts**
1. Linear pair axiom: the angles of a linear pair sum to 180°.
2. Vertically opposite angles are equal.
3. A transversal cutting parallel lines gives: corresponding angles equal; alternate interior angles equal; co-interior (same-side interior) angles supplementary.
4. Converse: if corresponding (or alternate) angles are equal the lines are parallel.
5. Lines parallel to the same line are parallel to each other.
6. Angle sum of a triangle = 180°; exterior angle = sum of the two interior opposite angles.

**Worked example.** Two parallel lines are cut by a transversal; one interior angle is (2x + 10)° and the co-interior angle is (3x − 20)°. Co-interior sum = 180: 5x − 10 = 180 ⇒ x = 38; the angles are 86° and 94°.

**Common errors**
- Treating co-interior angles as equal (they are supplementary).
- Using the parallel-line results when lines are not given parallel.

> **🧠 Mnemonic — transversal angle pairs**
> **"F, Z, C"**
> F — Corresponding angles (shape F): equal
> Z — Alternate angles (shape Z): equal
> C — Co-interior angles (shape C): sum 180°
> *Why it sticks:* the letter traced between the parallel lines tells you the rule.

### 2.3 Triangles and congruence

**Definition.** Two triangles are **congruent** if they are identical in shape and size, with corresponding parts equal (CPCT).

**Key facts**
1. Congruence criteria: SAS, ASA, AAS, SSS, and RHS (right-angle–hypotenuse–side).
2. **CPCT**: corresponding parts of congruent triangles are equal.
3. Angles opposite equal sides are equal (isosceles triangle theorem); converse also true.
4. In a triangle, the larger angle has the longer opposite side and vice versa.
5. Triangle inequality: the sum of any two sides exceeds the third.
6. AAA and SSA do not prove congruence.

**Worked example.** In triangle ABC with AB = AC, let AD be the bisector of angle A meeting BC at D. Then in triangles ABD and ACD: AB = AC, ∠BAD = ∠CAD, AD common ⇒ congruent by SAS ⇒ ∠B = ∠C (CPCT).

**Common errors**
- Using AAA or SSA as a criterion.
- Writing the vertices of congruent triangles in the wrong correspondence order.

> **🧠 Mnemonic — congruence tests**
> **"SAS, ASA, AAS, SSS, RHS"** — and the banned one **"ASS"** (SSA) is never allowed
> S-A-S — two sides and the included angle
> A-S-A — two angles and the included side
> A-A-S — two angles and a non-included side
> S-S-S — three sides
> R-H-S — right angle, hypotenuse, one side
> *Why it sticks:* remember the forbidden pair AAA / SSA by "no angle-only, no ambiguous side-side-angle".

---

## Unit 3 — Geometry: Figures

### 3.1 Quadrilaterals

**Definition.** A **quadrilateral** is a closed four-sided figure; the sum of its angles is 360°. A **parallelogram** has both pairs of opposite sides parallel.

**Key facts**
1. In a parallelogram: opposite sides equal; opposite angles equal; diagonals bisect each other; each diagonal divides it into two congruent triangles.
2. A quadrilateral is a parallelogram if: both pairs of opposite sides are equal; or both pairs of opposite angles are equal; or diagonals bisect each other; or one pair of opposite sides is equal and parallel.
3. Rectangle: parallelogram with a right angle; diagonals equal. Rhombus: parallelogram with all sides equal; diagonals perpendicular bisectors. Square: both.
4. **Mid-point theorem:** the segment joining the midpoints of two sides of a triangle is parallel to the third side and half its length.

**Worked example.** In a parallelogram ABCD, ∠A = 70°. Opposite ∠C = 70°; adjacent ∠B = 180° − 70° = 110° = ∠D.

**Common errors**
- Claiming diagonals of a parallelogram are equal (only in rectangles).
- Assuming diagonals of a rectangle are perpendicular.

> **🧠 Mnemonic — special parallelograms**
> **"RECT equal, RHOMB perpendicular"**
> RECT — Rectangle: diagonals are equal
> RHOMB — Rhombus: diagonals meet at 90°
> Square — both properties
> *Why it sticks:* a rectangle is a stretched box (equal diagonals); a rhombus is a kite-like diamond (crossing at right angles).

### 3.2 Circles

**Definition.** A **circle** is the set of all points in a plane at a fixed distance (radius) from a fixed point (centre). A **chord** joins two points of the circle; a **diameter** is the longest chord; an **arc** is a part of the circle.

**Key facts**
1. Equal chords subtend equal angles at the centre, and conversely.
2. The perpendicular from the centre to a chord bisects the chord; the line from the centre to the midpoint of a chord is perpendicular to it.
3. Equal chords are equidistant from the centre, and conversely.
4. The angle subtended by an arc at the centre is twice the angle at any point on the remaining circle.
5. Angles in the same segment are equal; angle in a semicircle is 90°.
6. A **cyclic quadrilateral** has all four vertices on a circle; its opposite angles sum to 180°. Converse also true.
7. Exactly one circle passes through three non-collinear points.

**Worked example.** Arc AB subtends 80° at the centre. The angle at a point P on the major arc is 40°. Angle in the minor segment (opposite side) = 180° − 40° = 140°.

**Common errors**
- Applying "angle at centre = 2 × angle at circumference" to angles on the same side of the chord incorrectly.
- Forgetting that opposite angles of a cyclic quadrilateral sum to 180°, not equal.

> **🧠 Mnemonic — circle theorems checklist**
> **"C-A-S-E-D"**
> C — Centre angle is double the circumference angle
> A — Angles in the same segment are equal
> S — Semicircle angle is 90°
> E — Equal chords, equal angles at centre
> D — Diameter-perpendicular bisects the chord
> *Why it sticks:* "cased" — a circle in its case; five rules, one word.

### 3.3 Areas of parallelograms and triangles

**Definition.** Figures lie **on the same base and between the same parallels** when they share a base and their opposite vertices lie on a line parallel to the base.

**Key facts**
1. Parallelograms on the same base and between the same parallels have equal area.
2. Area of a parallelogram = base × height.
3. A triangle and a parallelogram on the same base and between the same parallels: area of triangle = ½ area of parallelogram.
4. Triangles on the same base (or equal bases) and between the same parallels have equal area.
5. A median of a triangle divides it into two triangles of equal area.

**Worked example.** Parallelogram ABCD has base 12 cm and height 5 cm: area = 60 cm². A triangle on the same base between the same parallels has area 30 cm².

**Common errors**
- Using the slant side instead of the perpendicular height.
- Comparing figures not between the same parallels.

### 3.4 Constructions

**Definition.** A **construction** uses only a compass and an unmarked straightedge.

**Key facts**
1. Bisector of an angle: from the vertex, arc cuts both arms; from those two points, equal arcs meet; join to vertex.
2. Perpendicular bisector of a segment: arcs of equal radius greater than half the length from both ends; join intersections.
3. Angles of 60°, 30°, 90°, 45°, 120° can be constructed by bisecting and combining.
4. Triangle constructions possible: given base, a base angle and the sum or difference of the other two sides; given perimeter and two base angles.

**Worked example.** Construct 45°: draw a 90° (perpendicular), then bisect it.

**Common errors**
- Changing the compass radius between the two arcs of a bisector.
- Erasing construction arcs.

---

## Unit 4 — Mensuration

### 4.1 Heron's formula

**Definition.** **Heron's formula** gives the area of a triangle from its three sides a, b, c without needing its height.

**Rules**
s = (a + b + c)/2 (semi-perimeter); Area = √[s(s − a)(s − b)(s − c)]. Units: square units. Valid for any triangle with a + b > c etc.
For a quadrilateral, split by a diagonal into two triangles.

**Worked example.** Sides 13, 14, 15 cm: s = 21; area = √[21 × 8 × 7 × 6] = √7056 = 84 cm².

**Common errors**
- Using the perimeter instead of the semi-perimeter.
- Forgetting the square root.

> **🧠 Mnemonic — Heron's formula**
> **"S minus, S minus, S minus, S times — then root"**
> s — the semi-perimeter (half of a+b+c)
> Subtract each side from s in turn
> Multiply all four terms
> Take the square root
> *Why it sticks:* the chant "four S-terms, one root" matches the four factors under the radical.

### 4.2 Surface areas and volumes

**Definition.** **Curved/lateral surface area (CSA/LSA)** is the area of the side surfaces; **total surface area (TSA)** includes the bases; **volume** is the space enclosed.

**Rules** (r radius, h height, l slant height, a edge, π ≈ 22/7)
| Solid | CSA | TSA | Volume |
|---|---|---|---|
| Cuboid (l, b, h) | 2h(l + b) | 2(lb + bh + hl) | lbh |
| Cube | 4a² | 6a² | a³ |
| Cylinder | 2πrh | 2πr(r + h) | πr²h |
| Cone | πrl | πr(r + l) | ⅓πr²h |
| Sphere | 4πr² | 4πr² | (4/3)πr³ |
| Hemisphere | 2πr² | 3πr² | (2/3)πr³ |
Slant height of a cone: l² = r² + h².

**Worked example.** Cone r = 7 cm, h = 24 cm: l = √(49 + 576) = 25 cm; CSA = (22/7)(7)(25) = 550 cm²; volume = ⅓ × (22/7) × 49 × 24 = 1232 cm³.

**Common errors**
- Using the vertical height in the CSA of a cone (use l).
- Mixing units (cm with m).

> **🧠 Mnemonic — cone and sphere formulas**
> **"Pie-R-L for the cone's skin, third of a cylinder for its filling"**
> πrl — curved surface of cone
> ⅓πr²h — one-third of the cylinder that encloses it
> 4πr² — sphere surface, four circles
> (4/3)πr³ — sphere volume
> *Why it sticks:* a cone is exactly one third of its enclosing cylinder; a sphere's skin equals four flat circles.

---

## Unit 5 — Statistics and Probability

### 5.1 Statistics

**Definition.** **Statistics** collects, organises, presents and interprets data. **Raw data** is unorganised; a **frequency distribution** records how often each value or class occurs.

**Key facts**
1. Presentation: tables, bar graph, histogram (continuous classes, no gaps between bars), frequency polygon (join mid-points of class tops).
2. **Mean** = Σx / n; for grouped data with frequencies, mean = Σfx / Σf.
3. **Median**: middle value of ordered data; if n is odd it is the ((n+1)/2)-th value; if n is even it is the mean of the (n/2)-th and (n/2 + 1)-th values.
4. **Mode**: the value that occurs most often.
5. Class width = upper limit − lower limit; class mark = (lower + upper)/2.

**Worked example.** Data 3, 5, 7, 7, 8: mean = 30/5 = 6; median = 7; mode = 7. For 2, 4, 6, 10: median = (4 + 6)/2 = 5.

**Common errors**
- Not arranging data in order before finding the median.
- Using class limits instead of class marks for grouped means.

> **🧠 Mnemonic — measures of central tendency**
> **"Mean = Average, Median = Middle, Mode = Most"**
> Mean — total divided by count
> Median — the middle value after ordering
> Mode — the most frequent value
> *Why it sticks:* all three start with M and the second word starts with the same sound pattern (A, M, M).

### 5.2 Probability

**Definition.** The **experimental (empirical) probability** of an event E is P(E) = (number of trials in which E occurs) / (total number of trials).

**Key facts**
1. 0 ≤ P(E) ≤ 1; a **sure** event has probability 1; an **impossible** event has 0.
2. P(E) + P(not E) = 1.
3. The sum of the probabilities of all elementary events of an experiment is 1.
4. As the number of trials grows, the empirical probability approaches the theoretical value.
5. An **outcome** is one result of a trial; an **event** is a collection of outcomes.

**Worked example.** A coin is tossed 100 times: 54 heads. P(head) = 54/100 = 0.54; P(tail) = 1 − 0.54 = 0.46.

**Common errors**
- Writing probability as greater than 1 or as a negative number.
- Expecting a streak to "balance out" in a small number of trials.

> **🧠 Mnemonic — probability range**
> **"Zero never, One always"**
> 0 — impossible event
> 1 — sure event
> P(E) + P(Ē) = 1
> *Why it sticks:* the scale from "never" to "always" can never be exceeded.

> **Advanced Level (optional).** Items such as proofs of circle theorems, inequalities, and extended factorisation are expected at the Advanced Level.
> ⚠️ Unverified — the specific Advanced-Level content has not been published in a retrievable form.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Number-set nesting | N W Z Q R | Natural, Whole, Integers, Rational, Real |
| 2 | Laws of exponents | M-A, D-S, P-M | Multiply→Add, Divide→Subtract, Power→Multiply |
| 3 | Cube factorisation signs | SOAP | Same, Opposite, Always Positive |
| 4 | Quadrant signs | Plus-Plus, Minus-Plus, Minus-Minus, Plus-Minus | (+,+), (−,+), (−,−), (+,−) |
| 5 | Euclid's building blocks | D-A-P-T | Definitions, Axioms, Postulates, Theorems |
| 6 | Transversal angle pairs | F, Z, C | Corresponding equal, Alternate equal, Co-interior 180° |
| 7 | Congruence tests | SAS, ASA, AAS, SSS, RHS | Two sides + included angle; etc.; never AAA/SSA |
| 8 | Special parallelograms | RECT equal, RHOMB perpendicular | Rectangle diagonals equal; rhombus diagonals at 90° |
| 9 | Circle theorems | C-A-S-E-D | Centre double, Angles same segment, Semicircle 90°, Equal chords, Diameter bisects chord |
| 10 | Heron's formula | S minus ×3, S times, root | s(s−a)(s−b)(s−c) under root |
| 11 | Cone and sphere formulas | Pie-R-L; third of cylinder | πrl; ⅓πr²h; 4πr²; (4/3)πr³ |
| 12 | Central tendency | Mean=Average, Median=Middle, Mode=Most | Σx/n; middle value; most frequent |
| 13 | Probability range | Zero never, One always | 0 impossible, 1 sure |

---

## Sources
- NCERT, *Ganita Manjari* Part 1 and Part 2 (Grade 9, 2026-27) — chapter list not retrievable; content follows standard Grade 9 curriculum.
- NCF-SE 2023 (Secondary Stage mathematics).
- Parent syllabus: `01-School/Class-09/State/LA-Ladakh/LA_Class-09.md` §3.1.
