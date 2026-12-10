---
notes_for: school|DL|Class-09
board: DBSE / CBSE (Delhi, CBSE curriculum)
level: Class 9 (Secondary)
subject: Mathematics
textbook: Mathematics (NCERT, Class IX, legacy set as listed in the Delhi syllabus)
session: 2026-27
units_covered: 6
mnemonic_count: 18
last_written: 2026-10-06
---

# Delhi Class 9 — Mathematics: Complete Study Notes

*Based on the syllabus in `../DL_Class-09.md` §3.1 · Textbook: Mathematics, NCERT Class IX*

## How to use these notes

Each unit of the syllabus table is a `##` section; every chapter and named sub-topic is its own `###` heading with Definition, Key facts, Rules, Worked example and Common errors. Mnemonics are marked 🧠 and collected in the Master List at the end. Delhi Class 9 follows the CBSE scheme: 80 marks theory (3 hours) + 20 internal.

> ⚠️ Unverified — the syllabus flags that the weightage table (post-rationalisation, probability removed) and the textbook edition for 2026-27 must be confirmed against the CBSE Secondary Curriculum 2026-27 PDF. The mathematics below is the standard Class 9 content for each listed sub-topic.

---

## Unit I — Number Systems (10 marks)

### 1.1 Rational and irrational numbers

**Definition.** A **rational number** is a number that can be written as p/q with p, q integers and q ≠ 0. An **irrational number** cannot be so written. Together they form the **real numbers**.

**Key facts**
1. Every integer, terminating decimal and non-terminating recurring decimal is rational.
2. √2, √3, √5, π are irrational; √4 = 2 is rational.
3. Sum/difference/product/quotient of a non-zero rational and an irrational is irrational.
4. Between any two real numbers there are infinitely many rationals and irrationals.
5. Sum or product of two irrationals may be rational: √2 × √2 = 2.

**Rules.** To insert n rationals between a and b, write them with a common denominator and pick numbers between the numerators.

**Worked example.** Find a rational number between 3 and 4. Mean = (3 + 4)/2 = 7/2. Check 3 < 3.5 < 4. Hence 7/2 works; repeating the mean gives infinitely many.

**Common errors**
- Treating π = 22/7 as exact (22/7 is only an approximation; π is irrational).
- Believing 0.333... is irrational because it never ends; it repeats, so it is 1/3.

> **🧠 Mnemonic — number-system nesting**
> **"N W Z Q R"** — "Never Wear Zebra Quilts, Really"
> N — Natural (1, 2, 3...)
> W — Whole (adds 0)
> Z — Integers (adds negatives; Z from German Zahlen)
> Q — Rational (fractions p/q)
> R — Real (adds irrationals)
> *Why it sticks:* each set sits inside the next, like Russian dolls in alphabet-ish order.

### 1.2 Representation on the number line

**Definition.** The **number line** pairs every real number with exactly one point on a line, and every point with exactly one real number.

**Key facts**
1. Rationals are located by division of unit lengths into equal parts.
2. Irrationals like √2, √3 are located by the **spiral (Pythagorean) construction**.
3. To find p/q to given decimal places use **successive magnification** — zoom into the interval where the next digit lies.

**Rules.** √n: build a right triangle with perpendicular sides √(n−1) and 1; hypotenuse = √n. Swing an arc from O to the number line.

**Worked example.** Locate √2: at 1 on the line draw a perpendicular of length 1. Hypotenuse from O = √(1² + 1²) = √2. With a compass centred at O, mark this on the line.

**Common errors**
- Dividing the line into unequal parts when locating fractions.
- Forgetting the perpendicular is erected at the end of the previous length, not at O.

### 1.3 Decimal expansions

**Definition.** The **decimal expansion** of a real number is its representation in base 10; it is **terminating**, **non-terminating recurring** (repeating block) or **non-terminating non-recurring**.

**Key facts**
1. Rational ⇔ expansion terminates or recurs.
2. Irrational ⇔ expansion is non-terminating and non-recurring.
3. p/q (in lowest terms) terminates iff q has only prime factors 2 and/or 5.

**Rules (recurring to fraction).** Let x = 0.ab̄ repeating with n digits; multiply by 10ⁿ and subtract.

**Worked example.** Express 0.6666... = 0.6̄ as p/q. Let x = 0.666... Then 10x = 6.666... Subtracting: 9x = 6, so x = 2/3.

**Common errors**
- Subtracting with the wrong power of 10 (use 100x for a two-digit block).
- Writing 0.9999... as less than 1 (it equals exactly 1).

> **🧠 Mnemonic — decimal types**
> **"TRI"** — Terminating, Recurring, Irregular
> T — Terminating: rational
> R — Recurring: rational
> I — Irregular (non-terminating, non-recurring): irrational
> *Why it sticks:* only the irregular decimal is irrational — "irregular = irrational".

### 1.4 Operations on real numbers

**Definition.** Real numbers can be added, subtracted, multiplied and divided (by non-zero) with the usual laws: closure for rationals, commutative, associative, distributive.

**Key facts**
1. For positive reals a, b: √(ab) = √a·√b and √(a/b) = √a/√b.
2. (√a + √b)(√a − √b) = a − b.
3. (a + √b)(a − √b) = a² − b.
4. Sum of two irrationals can be rational: (2 + √3) + (2 − √3) = 4.

**Worked example.** Simplify (3 + √3)(3 − √3). Using (a + b)(a − b) = a² − b²: 9 − 3 = 6.

**Common errors**
- Writing √a + √b = √(a + b).
- Concluding that a number with a root sign is always irrational (√16 = 4).

### 1.5 Laws of exponents for real numbers

**Definition.** For a > 0 and rational exponents, aᵐ·aⁿ etc. obey the **laws of exponents**; a^(1/n) is the nth root of a.

**Rules**
- aᵐ × aⁿ = a^(m+n)
- (aᵐ)ⁿ = a^(mn)
- aᵐ / aⁿ = a^(m−n)
- aᵐ × bᵐ = (ab)ᵐ
- a⁰ = 1; a^(−n) = 1/aⁿ; a^(1/n) = ⁿ√a

**Worked example.** Simplify 8^(2/3). 8 = 2³, so 8^(2/3) = 2^(3 × 2/3) = 2² = 4.

**Common errors**
- Multiplying exponents when bases are multiplied (aᵐ·aⁿ adds exponents).
- Adding bases: 2³ × 2² ≠ 4⁵ (it is 2⁵).

> **🧠 Mnemonic — laws of exponents**
> **"Multiply Add, Divide Subtract, Power Multiply"**
> Multiply same bases: Add exponents
> Divide same bases: Subtract exponents
> Power of a power: Multiply exponents
> *Why it sticks:* the operation level drops by one — multiplication becomes addition, powers become multiplication.

### 1.6 Rationalisation

**Definition.** **Rationalising the denominator** means removing the surd from a denominator by multiplying numerator and denominator by a suitable **rationalising factor**.

**Key facts**
1. For 1/√a, factor is √a.
2. For 1/(a + √b), factor is (a − √b) (the conjugate).
3. For 1/(√a + √b), factor is (√a − √b).

**Worked example.** Rationalise 1/(√5 + √2). Multiply by (√5 − √2)/(√5 − √2): numerator √5 − √2; denominator 5 − 2 = 3. Result (√5 − √2)/3.

**Common errors**
- Multiplying only the denominator.
- Using (√a + √b) again instead of the conjugate with sign flipped.

---

## Unit II — Algebra (20 marks)

### 2.1 Polynomials in one variable, degree and zeroes

**Definition.** A **polynomial in one variable** x is an expression a₀ + a₁x + a₂x² + ... + aₙxⁿ with non-negative integer powers. The **degree** is the highest power of x. A **zero** of p(x) is a number c with p(c) = 0.

**Key facts**
1. Degree 1: linear; 2: quadratic; 3: cubic. Constant non-zero: degree 0; zero polynomial: degree undefined.
2. A linear polynomial ax + b has exactly one zero: −b/a.
3. A polynomial of degree n has at most n zeroes.
4. Expressions like 1/x or √x are not polynomials.

**Worked example.** Find the zero of p(x) = 3x − 12. Set 3x − 12 = 0, so x = 4. Check p(4) = 12 − 12 = 0.

**Common errors**
- Calling x² + 1/x a polynomial.
- Confusing a zero of the polynomial with the constant term.

> **🧠 Mnemonic — polynomials by degree**
> **"Cool Lions Quietly Chase Quails"**
> C — Constant (0)
> L — Linear (1)
> Q — Quadratic (2)
> C — Cubic (3)
> Q — Quartic (4)
> *Why it sticks:* the word order runs 0, 1, 2, 3, 4 in the same order as the degrees.

### 2.2 Remainder theorem

**Definition.** **Remainder theorem:** if p(x) is divided by (x − a), the remainder is p(a).

**Rules.** For divisor (ax + b), the remainder is p(−b/a).

**Worked example.** Find the remainder when p(x) = x³ + 3x² + 3x + 1 is divided by x + 1. Put x = −1: −1 + 3 − 3 + 1 = 0. Remainder 0.

**Common errors**
- Substituting +a for divisor (x + a); use −a.
- Doing long division when substitution is enough.

### 2.3 Factor theorem

**Definition.** **Factor theorem:** (x − a) is a factor of p(x) if and only if p(a) = 0.

**Key facts**
1. Special case of the remainder theorem with remainder zero.
2. To find factors of a cubic, test divisors of the constant term (±1, ±2...).
3. After finding one factor, divide to reduce to a quadratic.

**Worked example.** Factorise x³ − 6x² + 11x − 6. p(1) = 1 − 6 + 11 − 6 = 0, so (x − 1) is a factor. Dividing gives x² − 5x + 6 = (x − 2)(x − 3). Hence (x − 1)(x − 2)(x − 3).

**Common errors**
- Stopping after the first factor.
- Mis-signing: p(−1) = 0 gives factor (x + 1).

### 2.4 Algebraic identities

**Definition.** An **identity** is an equation true for all values of the variables.

**Rules / formulas**
1. (a + b)² = a² + 2ab + b²
2. (a − b)² = a² − 2ab + b²
3. a² − b² = (a + b)(a − b)
4. (x + a)(x + b) = x² + (a + b)x + ab
5. (a + b + c)² = a² + b² + c² + 2ab + 2bc + 2ca
6. (a + b)³ = a³ + b³ + 3ab(a + b)
7. (a − b)³ = a³ − b³ − 3ab(a − b)
8. a³ + b³ = (a + b)(a² − ab + b²)
9. a³ − b³ = (a − b)(a² + ab + b²)
10. If a + b + c = 0 then a³ + b³ + c³ = 3abc; in general a³ + b³ + c³ − 3abc = (a + b + c)(a² + b² + c² − ab − bc − ca).

**Worked example.** Evaluate 103 × 97. = (100 + 3)(100 − 3) = 10000 − 9 = 9991.

**Common errors**
- (a + b)² = a² + b² (missing 2ab).
- Sign slips in the cube-sum factor: a³ + b³ has (a² − ab + b²).

> **🧠 Mnemonic — sign pattern of cube factors**
> **"SOAP"** — Same, Opposite, Always Positive
> S — first sign in the bracket is the Same as in the cube expression
> O — second sign Opposite
> AP — last term Always Positive
> *Why it sticks:* a³ + b³ = (a + b)(a² − ab + b²): same (+), opposite (−), always positive (+).

### 2.5 Factorisation

**Definition.** **Factorising** writes a polynomial as a product of lower-degree polynomials.

**Key facts**
1. Order: common factor first; then grouping; then identities; then splitting the middle term; then the factor theorem.
2. For x² + bx + c find two numbers with sum b and product c.
3. For ax² + bx + c split b into two numbers with product ac.

**Worked example.** Factorise 2x² + 7x + 3. ac = 6; numbers with product 6 and sum 7: 6 and 1. 2x² + 6x + x + 3 = 2x(x + 3) + 1(x + 3) = (x + 3)(2x + 1).

**Common errors**
- Not taking out the common factor first.
- Leaving a factor that can be factorised further.

### 2.6 Linear equations in two variables — solutions

**Definition.** A **linear equation in two variables** has form ax + by + c = 0 with a, b not both zero. A **solution** is a pair (x, y) satisfying it.

**Key facts**
1. It has infinitely many solutions.
2. Each solution is a point on a straight line.
3. Two solutions are enough to draw its graph (a third as a check).

**Worked example.** Give two solutions of 2x + y = 7. Put x = 0: y = 7, (0, 7). Put x = 3: y = 1, (3, 1).

**Common errors**
- Thinking an equation in two variables has only one solution.
- Substituting into the wrong variable.

### 2.7 Graph of a linear equation in two variables

**Definition.** The **graph** of ax + by + c = 0 is the straight line made of all its solution points.

**Key facts**
1. Prepare a table of at least three (x, y) values.
2. Every point on the line is a solution; every solution lies on the line.
3. A point lies on the line if and only if its coordinates satisfy the equation; check by substitution.

**Worked example.** Draw x + y = 4: (0, 4), (2, 2), (4, 0). Plot and join; the line cuts the axes at 4 and 4.

**Common errors**
- Plotting only two points, which hides an arithmetic error.
- Stopping the line at the plotted points; extend it with arrowheads.

### 2.8 Equations of lines parallel to the axes

**Definition.** x = a is a line **parallel to the y-axis** through (a, 0); y = b is a line **parallel to the x-axis** through (0, b).

**Key facts**
1. x-axis itself: y = 0; y-axis itself: x = 0.
2. In two variables x = 3 means x + 0·y − 3 = 0.
3. In one variable x = 3 is a single point on the number line; in two variables it is a line.

**Worked example.** Draw y = −2: all points have ordinate −2, e.g. (−3, −2), (0, −2), (4, −2), giving a horizontal line 2 units below the x-axis.

**Common errors**
- Mixing up: x = a is vertical, y = b is horizontal.

> **🧠 Mnemonic — which line is which**
> **"x = a fixes the x, the line runs UP"**
> x = a — vertical line (parallel to the y-axis)
> y = b — horizontal line (parallel to the x-axis)
> *Why it sticks:* the equation freezes one coordinate, so the line can only move along the other axis: freeze x, travel along y.

---

## Unit III — Coordinate Geometry (4 marks)

### 3.1 Cartesian plane, axes and quadrants

**Definition.** The **Cartesian plane** is two perpendicular number lines — the **x-axis** (horizontal) and **y-axis** (vertical) — meeting at the **origin (0, 0)**, dividing the plane into four **quadrants**.

**Key facts**
1. Quadrants are numbered anticlockwise from the top right.
2. Signs: I (+,+), II (−,+), III (−,−), IV (+,−).
3. Points on the axes lie in no quadrant.
4. The idea is named after René Descartes.

**Worked example.** Locate (−3, 5) and (4, −2). (−3, 5): Quadrant II. (4, −2): Quadrant IV.

**Common errors**
- Numbering quadrants clockwise.
- Placing axis points in a quadrant.

> **🧠 Mnemonic — signs in the quadrants**
> **"All Stations To Central"** (anticlockwise I-IV; plus-minus first)
> I — (+, +) All positive
> II — (−, +) x negative
> III — (−, −) both negative
> IV — (+, −) y negative
> *Why it sticks:* just walk anticlockwise and flip one sign at a time: ++ → −+ → −− → +−.

### 3.2 Plotting points

**Definition.** To **plot** (a, b), move a units from the origin along the x-axis, then b units parallel to the y-axis.

**Key facts**
1. Right/up positive; left/down negative.
2. Reflection of (a, b) in the x-axis is (a, −b); in the y-axis is (−a, b).
3. A point (a, 0) lies on the x-axis; (0, b) on the y-axis.

**Worked example.** Plot A(2, 3), B(−2, 3), C(−2, −1), D(2, −1) and join. AB = 4, BC = 4 with right angles; ABCD is a square of side 4.

**Common errors**
- Plotting (y, x).
- Unequal scales on the axes.

### 3.3 Abscissa and ordinate

**Definition.** In (x, y), the **abscissa** is the x-coordinate (distance from the y-axis) and the **ordinate** is the y-coordinate (distance from the x-axis).

**Key facts**
1. Abscissa of every point on the y-axis is 0.
2. Ordinate of every point on the x-axis is 0.
3. Ordered pair: (2, 3) ≠ (3, 2).

**Worked example.** For P(−5, 7), abscissa = −5, ordinate = 7; distance from x-axis = 7, from y-axis = 5.

**Common errors**
- Calling the distance from the y-axis the ordinate.
- Writing distance as negative.

> **🧠 Mnemonic — order of coordinates**
> **"A before O, X before Y"**
> A — Abscissa comes first (x)
> O — Ordinate comes second (y)
> *Why it sticks:* alphabetical order A, O matches the order x, y; or "walk (x) before you climb (y)".

---

## Unit IV — Geometry (27 marks)

### 4.1 Euclid's definitions, axioms and postulates (Introduction to Euclid's Geometry)

**Definition.** Euclid (c. 300 BCE, *Elements*) built geometry from **definitions** (e.g. a point is that which has no part), **axioms/common notions** (general truths) and **postulates** (geometry-specific assumptions), then proved **theorems**.

**Key facts**
1. Axioms: things equal to the same thing are equal to one another; if equals are added to equals, wholes are equal; if equals are subtracted from equals, remainders are equal; things which coincide are equal; the whole is greater than the part; things which are double of the same thing are equal to one another.
2. Postulates: (1) a straight line may be drawn from any point to any point; (2) a terminated line can be produced indefinitely; (3) a circle can be drawn with any centre and radius; (4) all right angles are equal; (5) the parallel postulate.
3. A **theorem** is a statement proved from axioms and earlier results.

**Worked example.** If AB = CD and CD = EF, then AB = EF by the first axiom. If AB = CD, then AB + BC = CD + BC, so AC = BD, by "equals added to equals".

**Common errors**
- Confusing axioms (general) with postulates (geometric).
- Treating a proved result as an axiom.

> **🧠 Mnemonic — Euclid's five postulates in order**
> **"Join, Extend, Circle, Right, Parallel" — "Just Every Child Reads Poems"**
> J — Join any two points by a line
> E — Extend a line indefinitely
> C — Circle with any centre and radius
> R — all Right angles are equal
> P — Parallel postulate
> *Why it sticks:* the initials give a sentence in postulate order.

### 4.2 Equivalent versions of the fifth postulate

**Definition.** **Euclid's fifth postulate:** if a straight line falling on two straight lines makes the interior angles on the same side of it together less than two right angles, the two lines, if produced indefinitely, meet on that side.

**Key facts**
1. **Playfair's axiom** (equivalent): for every line l and every point P not on l, there is a unique line through P parallel to l.
2. Two distinct intersecting lines cannot both be parallel to the same line.
3. Alternate form: two lines intersecting at a point cannot be parallel to the same line.
4. Systems that reject the fifth postulate give non-Euclidean geometries.

**Worked example.** Given line l and a point P outside it, how many lines through P are parallel to l? By Playfair's axiom exactly one.

**Common errors**
- Saying "many" parallels through a point.
- Treating the fifth postulate as provable from the other four (it is independent).

### 4.3 Angle pairs (Lines and Angles)

**Definition.** Angles are classified by measure: acute (< 90°), right (90°), obtuse (90° to 180°), straight (180°), reflex (180° to 360°). **Complementary** angles sum to 90°; **supplementary** to 180°. A **linear pair** is two adjacent angles whose non-common arms form a line; **vertically opposite angles** are formed by two intersecting lines.

**Key facts**
1. Linear pair axiom: angles of a linear pair sum to 180°.
2. Vertically opposite angles are equal.
3. Angles around a point sum to 360°.

**Worked example.** Two lines intersect; one angle is 65°. Its vertically opposite angle is 65°; each adjacent angle is 180° − 65° = 115°.

**Common errors**
- Treating any two adjacent angles as a linear pair (non-common arms must form a line).
- Confusing complementary and supplementary.

> **🧠 Mnemonic — complementary vs supplementary**
> **"C for Corner (90°), S for Straight (180°)"**
> C — Complementary: forms a Corner, 90°
> S — Supplementary: forms a Straight line, 180°
> *Why it sticks:* the letters match the shape — a corner or a straight edge.

### 4.4 Parallel lines and a transversal

**Definition.** A **transversal** is a line cutting two or more lines at distinct points; it makes corresponding, alternate interior and co-interior (consecutive interior) angle pairs.

**Rules**
- If lines are parallel: corresponding angles are equal; alternate interior angles are equal; co-interior angles sum to 180°.
- Converses hold: if corresponding or alternate interior angles are equal, or co-interior angles sum to 180°, the lines are parallel.
- Lines parallel to the same line are parallel to each other.

**Worked example.** AB || CD with a transversal; one co-interior angle is 110°. The other is 180° − 110° = 70°.

**Common errors**
- Using the angle relations when the lines are not known to be parallel.
- Treating co-interior angles as equal.

> **🧠 Mnemonic — transversal angle shapes**
> **"F, Z, C" — F corresponding equal, Z alternate equal, C co-interior = 180°**
> F — corresponding angles (equal)
> Z — alternate interior (equal)
> C — co-interior (supplementary)
> *Why it sticks:* trace the letter shape across the two parallel lines.

### 4.5 Angle sum property of a triangle

**Definition.** The **angle sum property**: the three interior angles of a triangle add to 180°.

**Key facts**
1. Exterior angle = sum of the two interior opposite angles.
2. A triangle has at most one right or obtuse angle.
3. Proof: draw a line through one vertex parallel to the opposite side and use alternate angles.

**Worked example.** Angles of a triangle are in ratio 2 : 3 : 4. Sum parts = 9; one part = 180° ÷ 9 = 20°. Angles 40°, 60°, 80°.

**Common errors**
- Using 360° instead of 180°.
- Forgetting the exterior angle equals the opposite two, not the adjacent one.

### 4.6 Congruence criteria (SAS, ASA, SSS, RHS) (Triangles)

**Definition.** Two triangles are **congruent** if they have exactly the same shape and size; corresponding parts of congruent triangles (CPCT) are equal.

**Rules**
- **SAS:** two sides and the included angle equal.
- **ASA / AAS:** two angles and one side equal (the side may be included or not).
- **SSS:** three sides equal.
- **RHS:** right angle, hypotenuse and one side equal.
- AAA and SSA (non-right) are **not** criteria.

**Worked example.** In triangles ABC and PQR, AB = PQ, BC = QR, ∠B = ∠Q. By SAS the triangles are congruent, so AC = PR (CPCT) and ∠A = ∠P.

**Common errors**
- Using SSA / ASS or AAA.
- Writing congruence in the wrong vertex order (ABC ≅ PQR means A ↔ P, B ↔ Q, C ↔ R).

> **🧠 Mnemonic — congruence rules**
> **"SAS, ASA, SSS, RHS — and no BAD words: AAA, SSA"**
> SAS, ASA, SSS, RHS — valid rules
> AAA, SSA — invalid ("Ass" is banned)
> *Why it sticks:* the rule-breaking combinations are the ones you are told never to write.

### 4.7 Properties of isosceles triangles

**Definition.** An **isosceles triangle** has two equal sides.

**Key facts**
1. Angles opposite equal sides are equal.
2. Converse: sides opposite equal angles are equal.
3. In an equilateral triangle all angles are 60°.
4. The bisector of the vertex angle bisects the base at right angles.

**Worked example.** In triangle ABC, AB = AC and ∠A = 40°. Base angles are (180° − 40°) ÷ 2 = 70° each.

**Common errors**
- Applying the angle property to unequal sides.
- Assuming the altitude from a base vertex bisects the opposite side.

### 4.8 Inequalities in a triangle

**Definition.** Relationships among sides and angles of a triangle when they are unequal.

**Key facts**
1. If two sides are unequal, the angle opposite the longer side is larger.
2. The side opposite the larger angle is longer.
3. **Triangle inequality:** the sum of any two sides is greater than the third.
4. Of all segments from a point to a line, the perpendicular is shortest.

**Worked example.** Can 3, 4 and 8 form a triangle? 3 + 4 = 7 < 8, so no.

**Common errors**
- Checking only one pair of sides; test the two shorter sides against the longest.
- Using ≥ instead of > (equal gives a degenerate line).

### 4.9 Properties of parallelograms (Quadrilaterals)

**Definition.** A **parallelogram** is a quadrilateral whose both pairs of opposite sides are parallel. The angle sum of any quadrilateral is 360°.

**Key facts**
1. Opposite sides are equal; opposite angles are equal.
2. Diagonals bisect each other.
3. A diagonal divides it into two congruent triangles.
4. A quadrilateral is a parallelogram if one pair of opposite sides is equal and parallel, or both pairs equal, or diagonals bisect each other.
5. Rectangle: equal diagonals; rhombus: perpendicular diagonals; square: both.

**Worked example.** In parallelogram ABCD, ∠A = 70°. ∠C = 70°; ∠B = ∠D = 180° − 70° = 110°.

**Common errors**
- Saying diagonals of a parallelogram are equal (only for a rectangle).
- Thinking adjacent angles are equal.

> **🧠 Mnemonic — parallelogram family**
> **"Opposite sides, Opposite angles, Diagonals bisect — OOD"**
> O — Opposite sides equal and parallel
> O — Opposite angles equal
> D — Diagonals bisect each other
> *Why it sticks:* "odd" - three things that occur in pairs.

### 4.10 The mid-point theorem

**Definition.** **Mid-point theorem:** the line segment joining the mid-points of two sides of a triangle is parallel to the third side and equal to half of it.

**Key facts**
1. Converse: a line through the mid-point of one side parallel to another side bisects the third side.
2. Used to prove that the mid-points of the sides of any quadrilateral form a parallelogram.

**Worked example.** In triangle ABC, D and E are mid-points of AB and AC and BC = 10 cm. Then DE || BC and DE = 5 cm.

**Common errors**
- Forgetting "half" (DE = ½ BC).
- Applying it when the points are not mid-points.

### 4.11 Chords and arcs (Circles)

**Definition.** A **chord** is a line segment joining two points on a circle; a **diameter** is the longest chord. An **arc** is a part of the circle.

**Key facts**
1. Perpendicular from the centre to a chord bisects it; the line from the centre to the mid-point of a chord is perpendicular to it.
2. One and only one circle passes through three non-collinear points.
3. A diameter subtends a right angle at the circumference (semicircle).

**Worked example.** A chord 16 cm lies 6 cm from the centre. Half chord = 8; radius = √(8² + 6²) = 10 cm.

**Common errors**
- Using the full chord instead of half in the right triangle.
- Drawing a circle through collinear points.

### 4.12 Equal chords

**Definition.** Results linking equal chords with their distances and angles at the centre.

**Key facts**
1. Equal chords of a circle subtend equal angles at the centre; converse also true.
2. Equal chords are equidistant from the centre; converse also true.
3. Chord nearer the centre is longer.

**Worked example.** Chords AB and CD of a circle are equal and ∠AOB = 80°. Then ∠COD = 80°; OM = ON for perpendiculars to them.

**Common errors**
- Applying equal-distance results across different circles with different radii.

### 4.13 Angle subtended at the centre by an arc

**Definition.** The angle an arc makes at the centre is the **central angle**; at a point on the remaining circle it is the **inscribed angle**.

**Rules**
- Angle at the centre = 2 × angle at any point on the remaining part of the circle.
- Angles in the same segment are equal.
- Angle in a semicircle = 90°.

**Worked example.** Arc PQ subtends 100° at the centre. Angle at a point on the major arc = 50°.

**Common errors**
- Using the angle at the wrong side of the chord (minor vs major arc).

### 4.14 Cyclic quadrilaterals

**Definition.** A **cyclic quadrilateral** has all four vertices on a circle.

**Rules**
- Opposite angles sum to 180°.
- Converse: if a pair of opposite angles of a quadrilateral sums to 180°, it is cyclic.
- The exterior angle equals the interior opposite angle.

**Worked example.** In cyclic ABCD, ∠A = 105°. ∠C = 180° − 105° = 75°.

**Common errors**
- Applying the property to a non-cyclic quadrilateral.
- Adding adjacent instead of opposite angles.

> **🧠 Mnemonic — circle theorems**
> **"Centre = Double; Same segment = Same; Semicircle = 90; Cyclic = 180"**
> Centre = Double: central angle is twice the circumference angle
> Same segment = Same: equal angles
> Semicircle = 90°
> Cyclic opposite = 180°
> *Why it sticks:* four short rhyming slogans.

---

## Unit V — Mensuration (13 marks)

### 5.1 Area of a triangle by Heron's formula

**Definition.** **Heron's formula:** Area = √[s(s − a)(s − b)(s − c)], where a, b, c are sides and s = (a + b + c)/2 is the semi-perimeter.

**Key facts**
1. Useful when the height is not given.
2. Equilateral triangle: area = (√3/4)a².
3. Isosceles triangle with equal sides a and base b: area = (b/4)√(4a² − b²).

**Worked example.** Sides 13, 14, 15. s = 21; area = √(21 × 8 × 7 × 6) = √7056 = 84 cm².

**Common errors**
- Using the perimeter instead of s.
- Forgetting the square root.

> **🧠 Mnemonic — Heron's formula**
> **"s, then s minus each side, multiply, root"**
> s — semi-perimeter (half of a + b + c)
> (s−a)(s−b)(s−c) — subtract each side
> √ — square root of s times the product
> *Why it sticks:* the formula reads "S, S−A, S−B, S−C".

### 5.2 Application of Heron's formula to quadrilaterals

**Definition.** Split a quadrilateral by a diagonal into two triangles and add their areas.

**Key facts**
1. If a diagonal and four sides are given, apply Heron to each triangle.
2. For a right triangle half-product of legs is quicker than Heron.

**Worked example.** Quadrilateral ABCD with AB = 3, BC = 4, CD = 12, DA = 13, ∠B = 90°. AC = 5. Area ABC = 6. Triangle ACD: sides 5, 12, 13, a right triangle with area 30. Total 36 sq units.

**Common errors**
- Taking the wrong diagonal for which triangles have all sides known.

### 5.3 Surface area and volume of cube and cuboid

**Definition.** **Surface area** is the total area of faces; **volume** is the space occupied.

**Rules** (cuboid l, b, h; cube edge a)
- Total surface area (cuboid) = 2(lb + bh + hl); lateral = 2h(l + b)
- Volume = l × b × h
- Cube: TSA = 6a²; LSA = 4a²; V = a³; diagonal = a√3
- Cuboid diagonal = √(l² + b² + h²)

**Worked example.** Cuboid 5 × 4 × 3 cm: TSA = 2(20 + 12 + 15) = 94 cm²; V = 60 cm³.

**Common errors**
- Mixing units (cm² with cm³).
- Using LSA instead of TSA.

### 5.4 Right circular cylinder

**Rules** (radius r, height h)
- Curved surface area = 2πrh
- Total surface area = 2πr(r + h)
- Volume = πr²h

**Worked example.** r = 7 cm, h = 10 cm, π = 22/7: CSA = 2 × 22/7 × 7 × 10 = 440 cm²; V = 22/7 × 49 × 10 = 1540 cm³.

**Common errors**
- Including the top and bottom in CSA.
- Using diameter as radius.

### 5.5 Right circular cone

**Rules** (radius r, height h, slant height l)
- l = √(r² + h²)
- CSA = πrl; TSA = πr(l + r)
- Volume = ⅓πr²h

**Worked example.** r = 3, h = 4, so l = 5. CSA = π × 3 × 5 = 15π; V = ⅓π × 9 × 4 = 12π cm³.

**Common errors**
- Using h in place of l for CSA.
- Forgetting the ⅓ in volume.

### 5.6 Sphere and hemisphere

**Rules**
- Sphere: surface area = 4πr²; volume = (4/3)πr³
- Hemisphere: CSA = 2πr²; TSA = 3πr²; volume = (2/3)πr³

**Worked example.** r = 3.5 cm sphere: SA = 4 × 22/7 × 12.25 = 154 cm²; V = 4/3 × 22/7 × 42.875 = 179.67 cm³.

**Common errors**
- Writing TSA of a hemisphere as 2πr² (that is only the curved part).

> **🧠 Mnemonic — mensuration formulas**
> **"Cylinder 2-pi-r-h; Cone one-third; Sphere four, four-thirds"**
> Cylinder: CSA 2πrh, V πr²h
> Cone: CSA πrl, V ⅓πr²h (one-third of the cylinder)
> Sphere: 4πr² and (4/3)πr³
> *Why it sticks:* cone is one-third of a cylinder with the same base and height; sphere's 4 and 4/3 are neighbours.

---

## Unit VI — Statistics (6 marks)

### 6.1 Collection and presentation of data

**Definition.** **Data** are collected facts. **Primary data** are collected by the investigator; **secondary data** are taken from existing sources. A **frequency distribution** tabulates how often each value (or class) occurs.

**Key facts**
1. **Raw data** are unorganised; **ungrouped** gives each value; **grouped** uses class intervals.
2. **Class width** = upper limit − lower limit; **class mark** = (upper + lower)/2.
3. Tally marks aid counting (groups of five).
4. Inclusive vs exclusive classes: convert inclusive to exclusive by adjusting by half the gap.

**Worked example.** Marks 5, 7, 5, 8, 7, 5: frequency table 5 → 3, 7 → 2, 8 → 1; total 6.

**Common errors**
- Counting a boundary value in the wrong class (upper limit is excluded in exclusive classes).

### 6.2 Graphical representation: bar graphs, histograms and frequency polygons

**Definition.** A **bar graph** uses separated bars of equal width; a **histogram** uses touching rectangles for continuous classes (area proportional to frequency); a **frequency polygon** joins mid-points of class tops.

**Key facts**
1. In a histogram there are no gaps.
2. For unequal class widths, adjust heights: adjusted frequency = (minimum class size ÷ class size) × frequency.
3. A frequency polygon can be drawn without the histogram, using class marks, adding classes of zero frequency at both ends.

**Worked example.** Classes 0-10 (f = 4), 10-20 (f = 7): histogram rectangles of heights 4 and 7 on bases 0-10 and 10-20; polygon points at (5, 4), (15, 7), closed with (−5, 0) and (25, 0).

**Common errors**
- Leaving gaps in a histogram.
- Plotting polygon points at class limits instead of class marks.

> **🧠 Mnemonic — bar vs histogram**
> **"Bars have Breaks; Histograms are Hugging"**
> Bar graph — Breaks between bars (categories)
> Histogram — bars touch, like hugging (continuous classes)
> *Why it sticks:* the B of Bar and Break; the H of Histogram and Hug.

### 6.3 Mean, median and mode of ungrouped data

**Definition.** **Mean** = sum of observations ÷ number of observations. **Median** = middle value of data arranged in order. **Mode** = most frequent value.

**Rules**
- Mean x̄ = Σx / n; with frequencies, x̄ = Σfx / Σf.
- Median: if n odd, the ((n + 1)/2)th term; if n even, the average of the (n/2)th and (n/2 + 1)th terms.
- Mode: value with highest frequency; there may be two or none.

**Worked example.** Data 3, 8, 5, 8, 11, 7. Mean = 42/6 = 7. Ordered: 3, 5, 7, 8, 8, 11; median = (7 + 8)/2 = 7.5; mode = 8.

**Common errors**
- Finding the median without arranging the data in order.
- Dividing the sum by the number of distinct values rather than the number of observations.

> **🧠 Mnemonic — three averages**
> **"Mean = Average, Median = Middle, Mode = Most"**
> Mean — Add up and share equally
> Median — Middle of the ordered list
> Mode — Most frequent
> *Why it sticks:* all three start with M and each second word starts with the same letter.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Number systems | N W Z Q R | Natural, Whole, Integers (Z), Rational, Real |
| 2 | Decimal types | TRI | Terminating, Recurring (rational); Irregular (irrational) |
| 3 | Laws of exponents | Multiply Add, Divide Subtract, Power Multiply | aᵐaⁿ adds; aᵐ/aⁿ subtracts; (aᵐ)ⁿ multiplies |
| 4 | Degrees of polynomials | Cool Lions Quietly Chase Quails | Constant, Linear, Quadratic, Cubic, Quartic (0-4) |
| 5 | Cube factor signs | SOAP | Same, Opposite, Always Positive |
| 6 | Lines parallel to axes | x = a fixes x | x = a vertical; y = b horizontal |
| 7 | Quadrant signs | All Stations To Central | I (+,+), II (−,+), III (−,−), IV (+,−) |
| 8 | Coordinate order | A before O | Abscissa (x), then Ordinate (y) |
| 9 | Euclid's postulates | Just Every Child Reads Poems | Join, Extend, Circle, Right angles, Parallel |
| 10 | Complementary / supplementary | C for Corner, S for Straight | 90° and 180° |
| 11 | Transversal angles | F, Z, C | Corresponding, Alternate equal; Co-interior 180° |
| 12 | Congruence rules | SAS ASA SSS RHS (no AAA, SSA) | Valid and invalid criteria |
| 13 | Parallelogram properties | OOD | Opposite sides, Opposite angles, Diagonals bisect |
| 14 | Circle theorems | Centre Double; Same segment Same; Semicircle 90; Cyclic 180 | Four standard results |
| 15 | Heron's formula | s, s minus each side, multiply, root | √[s(s−a)(s−b)(s−c)] |
| 16 | Solid formulas | Cylinder 2πrh; Cone one-third; Sphere 4 and 4/3 | CSA/Volume of cylinder, cone, sphere |
| 17 | Bar vs histogram | Bars have Breaks | Bar has gaps; histogram touches |
| 18 | Averages | Mean Average, Median Middle, Mode Most | Three measures of central tendency |

---

## Sources

- NCERT, *Mathematics* Class IX (legacy set listed in the Delhi syllabus).
- CBSE Secondary Curriculum 2026-27: https://cbseacademic.nic.in/curriculum.html
- Parent syllabus: `01-School/Class-09/State/DL-Delhi/DL_Class-09.md` §3.1.
