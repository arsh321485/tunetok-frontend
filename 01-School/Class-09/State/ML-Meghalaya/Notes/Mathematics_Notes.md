---
notes_for: school|ML|Class-09
board: MBOSE
level: Class 9 (Secondary)
subject: Mathematics
textbook: Mathematics Class 9, NCERT (Meghalaya Edition)
session: 2026
units_covered: 12
mnemonic_count: 21
last_written: 2026-10-06
---

# MBOSE Class 9 — Mathematics: Complete Study Notes

*Based on the syllabus in `../ML_Class-09.md` §3.1 · Textbook: Mathematics Class 9, NCERT (Meghalaya Edition)*

## How to use these notes

Every unit and sub-topic of the MBOSE Class 9 Mathematics syllabus (12 units, 80 external marks) appears here as its own heading, in the same order. Marks per unit are shown in the unit heading. Each section gives the definition, rules, a worked example, common errors and, where useful, a memory trigger. Mnemonics are marked 🧠 and are collected into one revision table at the end of the file.

---

## Unit 1 — Number Systems (6 marks)

### 1.1 Concept of rational and irrational numbers

**Definition.** A **rational number** is any number that can be written as p/q where p and q are integers and q ≠ 0. An **irrational number** cannot be written in this form.

**Key facts**

1. Natural numbers N = 1, 2, 3 … ; whole numbers W = 0, 1, 2 … ; integers Z = … −2, −1, 0, 1, 2 …
2. N ⊂ W ⊂ Z ⊂ Q ⊂ R.
3. Between any two rational numbers there are infinitely many rational numbers.
4. √2, √3, √5, π are irrational. √4 = 2 is rational.
5. Sum, difference, product, quotient (non-zero divisor) of two rationals is rational. Rational + irrational = irrational; non-zero rational × irrational = irrational.

**Rules**

- Rational number between a and b: (a + b)/2.
- To show √n is irrational (n not a perfect square) use proof by contradiction.

**Worked example**

Find a rational number between 1/3 and 1/2.
(1/3 + 1/2)/2 = (5/6)/2 = **5/12**. Check: 1/3 = 4/12 < 5/12 < 6/12 = 1/2 ✓

**Common errors**

- Calling 22/7 irrational. It is rational; π is irrational (22/7 is only an approximation).
- Treating √9 or √16 as irrational.

> **🧠 Mnemonic — number-set nesting**
> **"NeW ZeBras Quietly Run"**
> N — Natural
> W — Whole
> Z — Integers
> Q — Rational
> R — Real
> *Why it sticks:* each set sits inside the next, like a stack of boxes.

### 1.2 Real numbers and their decimal expansions

**Definition.** A **real number** is any rational or irrational number; every real number corresponds to exactly one point on the number line.

**Key facts**

1. A rational number has a decimal expansion that is **terminating** (e.g. 7/8 = 0.875) or **non-terminating recurring** (e.g. 1/3 = 0.333…).
2. An irrational number has a decimal expansion that is **non-terminating non-recurring** (e.g. 0.10110111…).
3. 0.9999… = 1 exactly.
4. To locate √n on the number line, use the spiral of right triangles (Pythagoras).

**Rules**

- Recurring to fraction: let x = 0.333…, 10x = 3.333…, subtract: 9x = 3, x = 1/3.
- For 0.ab with two repeating digits multiply by 100.

**Worked example**

Express 0.6666… as p/q.
Let x = 0.666…; 10x = 6.666…; 10x − x = 6 ⇒ 9x = 6 ⇒ x = **2/3**.

**Common errors**

- Thinking every non-terminating decimal is irrational — only non-recurring ones are.
- Multiplying by 10 when two digits repeat (multiply by 100).

> **🧠 Mnemonic — decimal types**
> **"Rational Repeats or Rests; Irrational Runs Randomly"**
> Rational — terminates (rests) or recurs (repeats)
> Irrational — never ends, never repeats
> *Why it sticks:* R-R for rational, I-R for irrational run.

### 1.3 Operations on real numbers

**Definition.** Addition, subtraction, multiplication and division of real numbers, including **rationalising the denominator** — removing a surd from a denominator.

**Key facts**

1. (a + √b)(a − √b) = a² − b (conjugates).
2. Rationalising factor of 1/(a + √b) is (a − √b).
3. √a × √b = √(ab); √a / √b = √(a/b) for a, b > 0.

**Worked example**

Rationalise 1/(2 + √3).
Multiply top and bottom by (2 − √3): (2 − √3)/(4 − 3) = **2 − √3**.

**Common errors**

- Writing √a + √b = √(a + b). It is false.
- Multiplying only the denominator and not the numerator.

> **🧠 Mnemonic — rationalising**
> **"Flip the sign, kill the root"**
> Flip the sign between the terms (conjugate); the product becomes a² − b, root gone.
> *Why it sticks:* the middle terms cancel, leaving a difference of squares.

### 1.4 Laws of exponents for real numbers

**Definition.** For a > 0 and rational m, n, **aᵐ** means a multiplied by itself m times; a^(1/n) is the **n-th root** of a.

**Rules**

1. aᵐ × aⁿ = aᵐ⁺ⁿ
2. (aᵐ)ⁿ = aᵐⁿ
3. aᵐ / aⁿ = aᵐ⁻ⁿ
4. aᵐ × bᵐ = (ab)ᵐ
5. a⁰ = 1; a⁻ⁿ = 1/aⁿ

**Worked example**

Simplify 2^(2/3) × 2^(1/3) = 2^(2/3 + 1/3) = 2¹ = **2**.
Evaluate 64^(−2/3) = 1/(64^(2/3)) = 1/(4²) = **1/16**.

**Common errors**

- Multiplying exponents in aᵐ × aⁿ (you add them).
- Applying the law when the bases differ.

> **🧠 Mnemonic — which law**
> **"Multiply — Add; Power — Multiply; Divide — Subtract"**
> Same base × : add exponents
> Power of a power: multiply exponents
> Same base ÷ : subtract exponents
> *Why it sticks:* the operation 'steps down' one level to the exponent.

---

## Unit 2 — Polynomials (10 marks)

### 2.1 Polynomials in one variable — term and coefficient

**Definition.** A **polynomial in one variable x** is an expression of the form a₀ + a₁x + a₂x² + … + aₙxⁿ where the aᵢ are real numbers and powers of x are whole numbers. Each part such as 3x² is a **term**; the number multiplying the power of x (here 3) is its **coefficient**.

**Key facts**

1. Powers of the variable must be whole numbers: x + 1/x and √x + 2 are **not** polynomials.
2. A constant (e.g. 5) is a **constant polynomial**.
3. Polynomials can be named by number of terms: monomial (1), binomial (2), trinomial (3).

**Worked example**

p(x) = 4x³ − 7x + 2. Terms: 4x³, −7x, 2. Coefficient of x³ is 4, of x² is 0, of x is −7.

**Common errors**

- Counting 1/x or √x terms as polynomial terms.
- Forgetting that a missing power has coefficient 0.

### 2.2 Degree, zero polynomial, linear, quadratic and cubic polynomials

**Definition.** The **degree** of a polynomial in one variable is the highest power of the variable. The **zero polynomial** is the constant polynomial 0; its degree is **not defined**.

**Key facts**

1. Degree 1 → **linear** (ax + b, a ≠ 0).
2. Degree 2 → **quadratic** (ax² + bx + c, a ≠ 0).
3. Degree 3 → **cubic** (ax³ + bx² + cx + d, a ≠ 0).
4. A non-zero constant has degree 0.

**Worked example**

Degree of 5x⁴ − 3x² + 8 is **4** (quartic). Degree of 7 is **0**.

**Common errors**

- Assigning degree 0 to the zero polynomial; it is undefined.
- Taking the degree as the number of terms.

> **🧠 Mnemonic — degree names**
> **"1 Line, 2 Quad, 3 Cube"**
> Degree 1 — linear
> Degree 2 — quadratic (square, 4 sides)
> Degree 3 — cubic
> *Why it sticks:* line has one dimension, quad = four-sided yet degree two, cube = three.

### 2.3 Zeroes of a polynomial

**Definition.** A **zero** of p(x) is a number c for which p(c) = 0.

**Key facts**

1. A linear polynomial ax + b has exactly one zero: −b/a.
2. A polynomial of degree n has at most n zeroes.
3. A zero may be 0 itself (p(x) = x has zero 0).
4. A non-zero constant polynomial has no zero; every real number is a zero of the zero polynomial.

**Worked example**

Find the zero of p(x) = 2x + 5. 2x + 5 = 0 ⇒ x = **−5/2**.
Is 2 a zero of x² − 3x + 2? p(2) = 4 − 6 + 2 = 0 ✓ yes.

**Common errors**

- Confusing "zero of the polynomial" with "the constant term is zero".
- Writing the zero of ax + b as b/a instead of −b/a.

### 2.4 Factorisation of polynomials and the Factor Theorem

**Definition.** **Remainder Theorem:** if p(x) is divided by (x − a) the remainder is p(a). **Factor Theorem:** (x − a) is a factor of p(x) if and only if p(a) = 0.

**Rules**

- For (ax + b), the zero is −b/a; test p(−b/a) = 0.
- Factorising a quadratic x² + bx + c: find two numbers with product c and sum b (splitting the middle term).
- Cubic: find one root by trial (±factors of constant term), divide, then factorise the quadratic.

**Worked example**

Factorise x³ − 6x² + 11x − 6.
Try x = 1: 1 − 6 + 11 − 6 = 0 ✓ so (x − 1) is a factor.
Divide: x³ − 6x² + 11x − 6 = (x − 1)(x² − 5x + 6) = (x − 1)(x − 2)(x − 3).

**Common errors**

- Testing p(a) for factor (x + a) instead of p(−a).
- Sign errors when splitting the middle term.

> **🧠 Mnemonic — Factor Theorem test**
> **"Zero value, factor true"**
> If p(a) = 0 then (x − a) is a factor; if the remainder is non-zero it is not.
> *Why it sticks:* a perfect (zero) remainder means the division leaves nothing over.

### 2.5 Algebraic identities

**Definition.** An **identity** is an equation true for every value of the variables.

**Rules**

1. (x + y)² = x² + 2xy + y²
2. (x − y)² = x² − 2xy + y²
3. x² − y² = (x + y)(x − y)
4. (x + a)(x + b) = x² + (a + b)x + ab
5. (x + y + z)² = x² + y² + z² + 2xy + 2yz + 2zx
6. (x + y)³ = x³ + y³ + 3xy(x + y)
7. (x − y)³ = x³ − y³ − 3xy(x − y)
8. x³ + y³ + z³ − 3xyz = (x + y + z)(x² + y² + z² − xy − yz − zx)
9. If x + y + z = 0, then x³ + y³ + z³ = 3xyz.

**Worked example**

Evaluate 103 × 97 = (100 + 3)(100 − 3) = 10000 − 9 = **9991**.
Expand (2a + 3b)² = 4a² + 12ab + 9b².

**Common errors**

- (x + y)² = x² + y² (missing 2xy).
- Wrong sign of the middle term in a cube: (x − y)³ has −3xy(x − y).

> **🧠 Mnemonic — square of a binomial**
> **"First squared, twice the product, last squared"**
> (a ± b)² = a² ± 2ab + b²
> *Why it sticks:* a three-beat chant matching the three terms.

---

## Unit 3 — Coordinate Geometry (5 marks)

### 3.1 Basic concept of coordinate geometry

**Definition.** **Coordinate geometry** fixes the position of a point in a plane using an ordered pair of numbers measured from two perpendicular reference lines.

**Key facts**

1. René Descartes (a French mathematician) introduced the method.
2. The point is written (x, y); order matters: (2, 3) ≠ (3, 2).

**Worked example**

A point 4 units right and 3 units up from the origin is (4, 3).

**Common errors**

- Reversing the order x and y.

### 3.2 Cartesian system — coordinate plane and axes

**Definition.** The **Cartesian plane** is formed by a horizontal number line (**x-axis**) and a vertical number line (**y-axis**) intersecting at right angles.

**Key facts**

1. x-axis: XOX′; y-axis: YOY′.
2. Points on the x-axis have y = 0, i.e. (a, 0); points on the y-axis have x = 0, i.e. (0, b).
3. Equal scale is usually chosen on both axes.

**Worked example**

(5, 0) lies on the x-axis; (0, −2) lies on the y-axis.

**Common errors**

- Plotting (0, b) on the x-axis.

### 3.3 Origin, abscissa and ordinate

**Definition.** The **origin** O is the point (0, 0) where the axes meet. The **abscissa** is the x-coordinate (distance from the y-axis); the **ordinate** is the y-coordinate (distance from the x-axis).

**Worked example**

For (−3, 7): abscissa = −3, ordinate = 7.

**Common errors**

- Swapping abscissa and ordinate.

> **🧠 Mnemonic — abscissa vs ordinate**
> **"A before O, X before Y"**
> Abscissa — x (first)
> Ordinate — y (second)
> *Why it sticks:* alphabetical order matches x-then-y order.

### 3.4 Quadrants

**Definition.** The axes divide the plane into four **quadrants**, numbered anticlockwise from the top right.

**Key facts**

| Quadrant | Signs (x, y) |
|---|---|
| I | (+, +) |
| II | (−, +) |
| III | (−, −) |
| IV | (+, −) |

Points on the axes belong to no quadrant.

**Worked example**

(−2, −5) lies in quadrant III; (3, −1) in IV.

**Common errors**

- Numbering quadrants clockwise.

> **🧠 Mnemonic — signs in quadrants**
> **"Plus-Plus, Minus-Plus, Minus-Minus, Plus-Minus"**
> I (+,+); II (−,+); III (−,−); IV (+,−)
> *Why it sticks:* the x-sign flips first, then y flips, then x flips back — moving anticlockwise.

---

## Unit 4 — Linear Equations in Two Variables (5 marks)

### 4.1 Linear equations

**Definition.** A **linear equation in two variables** is an equation of the form **ax + by + c = 0**, where a, b, c are real numbers and a and b are not both zero.

**Key facts**

1. Its graph is a straight line.
2. x = 3 can be written as 1·x + 0·y − 3 = 0 (a line parallel to the y-axis); y = k is parallel to the x-axis.

**Worked example**

Write 2x + 3 = 0 in the form ax + by + c = 0 in two variables: 2x + 0·y + 3 = 0, so a = 2, b = 0, c = 3.

**Common errors**

- Saying a = 0 and b = 0 is allowed.

### 4.2 Solution of a linear equation

**Definition.** A **solution** is a pair (x, y) that satisfies the equation.

**Key facts**

1. A linear equation in two variables has **infinitely many** solutions.
2. Every solution corresponds to a point on its line; every point on the line is a solution.
3. To draw the graph, find at least two (preferably three) solutions, plot, join with a line.

**Worked example**

Find solutions of x + 2y = 6. If x = 0, y = 3; if x = 2, y = 2; if x = 6, y = 0 → points (0, 3), (2, 2), (6, 0). Check (2, 2): 2 + 4 = 6 ✓

**Common errors**

- Plotting only two points and not checking with a third.
- Giving a single solution as "the" answer.

> **🧠 Mnemonic — graph steps**
> **"Table, Plot, Join, Check"**
> T — make a table of (x, y)
> P — plot the points
> J — join with a straight line
> C — verify with a third point
> *Why it sticks:* four verbs in the order you do them.

---

## Unit 5 — Introduction to Euclid's Geometry (5 marks)

### 5.1 Introduction

**Definition.** **Euclid's geometry** is the deductive system set out by the Greek mathematician **Euclid** (c. 300 BCE) in his work *The Elements*, built from definitions, axioms and postulates.

**Key facts**

1. *The Elements* has 13 chapters.
2. A **theorem** is a statement proved using definitions, axioms, postulates and earlier theorems.
3. Euclid's method became the model for logical proof.

**Common errors**

- Calling Euclid an Indian mathematician; he was Greek (Alexandria).

### 5.2 Euclid's definitions

**Key facts**

1. A **point** is that which has no part.
2. A **line** is breadthless length.
3. The ends of a line are points.
4. A **straight line** lies evenly with the points on itself.
5. A **surface** is that which has length and breadth only.
6. The edges of a surface are lines.
7. A **plane surface** lies evenly with the straight lines on itself.

**Worked example**

State the number of dimensions of a point, line and surface: 0, 1 and 2.

**Common errors**

- Treating the definitions of point and line as exact. They use undefined terms (part, breadth, length) — these remain undefined.

### 5.3 Axioms and postulates

**Definition.** **Axioms** are general self-evident truths used throughout mathematics; **postulates** are assumptions specific to geometry.

**Euclid's axioms**

1. Things equal to the same thing are equal to one another.
2. If equals are added to equals, the wholes are equal.
3. If equals are subtracted from equals, the remainders are equal.
4. Things which coincide with one another are equal to one another.
5. The whole is greater than the part.
6. Things which are double of the same things are equal to one another.
7. Things which are halves of the same things are equal to one another.

**Euclid's five postulates**

1. A straight line may be drawn from any one point to any other point.
2. A terminated line can be produced indefinitely.
3. A circle can be drawn with any centre and any radius.
4. All right angles are equal to one another.
5. If a straight line falling on two straight lines makes the interior angles on one side of it together less than two right angles, the two straight lines, if produced indefinitely, meet on that side.

**Worked example**

If AB = PQ and PQ = XY, then AB = XY (Axiom 1).

**Common errors**

- Mixing up axioms and postulates; the fifth postulate is the **parallel postulate**.
- Stating postulate 5 as "the sum of interior angles is 180°" without the meeting condition.

> **🧠 Mnemonic — five postulates in order**
> **"Join, Produce, Circle, Right, Parallel"**
> 1 — Join any two points by a line
> 2 — Produce a line indefinitely
> 3 — Circle with any centre and radius
> 4 — All Right angles equal
> 5 — Parallel postulate (meeting of lines)
> *Why it sticks:* the verbs map to the postulates in order.

---

## Unit 6 — Lines and Angles (5 marks)

### 6.1 Basic terms and definitions

**Definition.** A **line segment** has two end points; a **ray** has one; a **line** has none (extends both ways). An **angle** is formed when two rays share a common end point (vertex).

**Key facts**

| Angle | Measure |
|---|---|
| Acute | 0° < θ < 90° |
| Right | 90° |
| Obtuse | 90° < θ < 180° |
| Straight | 180° |
| Reflex | 180° < θ < 360° |

Complementary angles sum to 90°; supplementary angles sum to 180°.

**Worked example**

Complement of 35° = 55°; supplement of 35° = 145°.

**Common errors**

- Mixing up complementary (90°) and supplementary (180°).

> **🧠 Mnemonic — complementary vs supplementary**
> **"C for Corner (90°), S for Straight (180°)"**
> *Why it sticks:* a corner is a right angle, a straight line is 180°.

### 6.2 Intersecting and non-intersecting lines

**Definition.** Two lines in a plane that meet at a point are **intersecting**; lines that never meet however far produced are **non-intersecting (parallel)**.

**Key facts**

1. Two distinct lines have at most one common point.
2. When two lines intersect, **vertically opposite angles are equal**.
3. Distance between parallel lines is constant.

**Worked example**

Two lines intersect and one angle is 70°. The vertically opposite angle is 70°; the adjacent angles are 180° − 70° = 110°.

**Common errors**

- Saying adjacent angles are equal.

### 6.3 Pairs of angles — axioms and theorem

**Definition.** A **linear pair** is a pair of adjacent angles whose non-common arms form a straight line.

**Rules**

1. **Linear pair axiom:** if a ray stands on a line, the two adjacent angles sum to 180°; conversely, if two adjacent angles sum to 180°, the outer arms form a line.
2. **Theorem:** vertically opposite angles are equal.
3. Transversal cutting parallel lines: corresponding angles equal; alternate interior angles equal; co-interior angles sum to 180°. The converses also hold.
4. **Angle sum property:** the angles of a triangle sum to 180°; an exterior angle equals the sum of the two interior opposite angles.

**Worked example**

Transversal cuts AB ∥ CD; one corresponding angle is 65°. Alternate interior angle = 65°; co-interior angle = 115°.

**Common errors**

- Using the alternate/corresponding rule when the lines are not parallel.
- Mislabelling co-interior as equal.

> **🧠 Mnemonic — transversal angle pairs**
> **"F is Equal, Z is Equal, C adds to 180"**
> F-shape — corresponding angles equal
> Z-shape — alternate interior angles equal
> C-shape — co-interior angles sum to 180°
> *Why it sticks:* trace the letter on the figure to spot the pair.

### 6.4 Lines parallel to the same line

**Definition and rule.** Lines which are parallel to the same line are parallel to each other.

**Worked example**

If l ∥ m and m ∥ n then l ∥ n.

**Common errors**

- Applying it in 3-D space without care (this theorem holds in a plane in this course).

---

## Unit 7 — Triangles (8 marks)

### 7.1 Congruence of triangles

**Definition.** Two triangles are **congruent** if they have the same shape and the same size, i.e. sides and angles of one equal the corresponding sides and angles of the other (symbol ≅).

**Key facts**

1. Order of letters matters: △ABC ≅ △PQR means A↔P, B↔Q, C↔R.
2. CPCT — corresponding parts of congruent triangles are equal.
3. Angles opposite equal sides are equal (isosceles triangle); sides opposite equal angles are equal.

**Worked example**

In isosceles △ABC with AB = AC, show ∠B = ∠C: draw the bisector AD; △ABD ≅ △ACD by SAS; so ∠B = ∠C by CPCT.

**Common errors**

- Writing the congruence with letters out of order.

### 7.2 Criteria for congruence — SAS, ASA, AAS, SSS, RHS

**Rules**

| Criterion | Meaning |
|---|---|
| SAS | Two sides and the **included** angle equal |
| ASA | Two angles and the **included** side equal |
| AAS | Two angles and a non-included side equal |
| SSS | Three sides equal |
| RHS | Right angle, hypotenuse and one side equal (right triangles only) |

**Worked example**

AB = PQ = 5 cm, ∠B = ∠Q = 60°, BC = QR = 7 cm ⇒ △ABC ≅ △PQR by SAS.

**Common errors**

- Using **SSA** or **AAA** — neither proves congruence.
- Using SAS where the angle is not between the two sides.

> **🧠 Mnemonic — valid congruence criteria**
> **"SAS, ASA, AAS, SSS, RHS — and no 'Donkey' (ASS) or AAA"**
> Valid: SAS, ASA, AAS, SSS, RHS
> Invalid: SSA, AAA
> *Why it sticks:* the banned ones form a rude word, so you remember to avoid them.

---

## Unit 8 — Quadrilaterals (6 marks)

### 8.1 Parallelogram — properties and theorems

**Definition.** A **parallelogram** is a quadrilateral whose opposite sides are parallel.

**Key facts**

1. Angle sum of a quadrilateral = 360°.
2. A diagonal divides a parallelogram into two congruent triangles.
3. Opposite sides are equal; opposite angles are equal; diagonals bisect each other.
4. Converses: a quadrilateral is a parallelogram if (a) opposite sides equal, or (b) opposite angles equal, or (c) diagonals bisect each other, or (d) one pair of opposite sides is equal and parallel.
5. Rectangle — parallelogram with a right angle; rhombus — all sides equal; square — both.
6. Diagonals of a rectangle are equal; of a rhombus are perpendicular bisectors of each other.

**Worked example**

In parallelogram ABCD, ∠A = 70°. ∠C = 70°, ∠B = ∠D = 110°.

**Common errors**

- Assuming diagonals of a parallelogram are equal or perpendicular — only for rectangle / rhombus respectively.

> **🧠 Mnemonic — parallelogram properties**
> **"Opposites Equal, Diagonals Bisect"**
> Opposite sides equal; opposite angles equal; diagonals bisect each other
> *Why it sticks:* three properties, two key words.

### 8.2 Mid-point Theorem

**Definition.** The line segment joining the **mid-points of two sides** of a triangle is **parallel to the third side** and **half of it**.

**Rules**

- If D, E are mid-points of AB, AC, then DE ∥ BC and DE = ½ BC.
- Converse: a line through the mid-point of one side parallel to another side bisects the third side.

**Worked example**

In △ABC, BC = 12 cm; D, E mid-points of AB, AC. DE = ½ × 12 = **6 cm**.

**Common errors**

- Using the theorem for non-mid-points.

---

## Unit 9 — Circles (10 marks)

### 9.1 Angle subtended by a chord at a point

**Definition.** A **chord** joins two points of a circle; the angle it **subtends** at a point is the angle formed by joining that point to both ends.

**Key facts**

1. Equal chords subtend equal angles at the centre; conversely, equal angles at the centre mean equal chords.
2. The diameter is the longest chord.

**Worked example**

Two equal chords AB and CD each subtend an angle at centre O: ∠AOB = ∠COD (by congruence SSS).

**Common errors**

- Applying equal-angle result at points on the circumference instead of the centre.

### 9.2 Perpendicular from the centre to a chord

**Rules**

1. The perpendicular from the centre to a chord **bisects** the chord.
2. Converse: the line from the centre to the midpoint of a chord is perpendicular to it.

**Worked example**

Radius 5 cm, chord 8 cm. Half chord = 4; distance d = √(5² − 4²) = **3 cm**.

**Common errors**

- Forgetting to halve the chord.

### 9.3 Equal chords and their distances from the centre

**Rules**

1. Equal chords are equidistant from the centre.
2. Chords equidistant from the centre are equal.

**Worked example**

Chord AB is 3 cm from centre; chord CD, equal to AB, is also 3 cm away.

**Common errors**

- Thinking a longer chord is farther from the centre (it is nearer).

### 9.4 Angle subtended by an arc

**Rules**

1. The angle subtended by an arc at the centre is **double** the angle at any point on the remaining part of the circle.
2. Angles in the same segment are equal.
3. Angle in a semicircle = 90°.

**Worked example**

Arc AB subtends 80° at the centre. Angle at the circumference = **40°**.

**Common errors**

- Halving when the angle is already on the circumference, or doubling the wrong way.

> **🧠 Mnemonic — centre vs circumference angle**
> **"Centre is Double, Circumference is Half"**
> Angle at centre = 2 × angle at circumference
> *Why it sticks:* the centre is the 'boss' and gets the bigger number.

### 9.5 Cyclic quadrilaterals

**Definition.** A quadrilateral whose four vertices lie on a circle is **cyclic**.

**Rules**

1. Opposite angles of a cyclic quadrilateral are **supplementary** (sum to 180°).
2. Converse: if opposite angles sum to 180° the quadrilateral is cyclic.
3. Exterior angle equals the interior opposite angle.

**Worked example**

In cyclic ABCD, ∠A = 105°. ∠C = 180° − 105° = **75°**.

**Common errors**

- Saying adjacent angles sum to 180°.
- Applying the property to a non-cyclic quadrilateral (a parallelogram is cyclic only if it is a rectangle).

> **🧠 Mnemonic — cyclic quadrilateral**
> **"Opposite Angles: 180, Cycle Complete"**
> Opposite angles supplementary
> *Why it sticks:* opposite corners face each other across the circle and 'complete' a half-turn.

---

## Unit 10 — Heron's Formula (5 marks)

### 10.1 Area of a triangle by Heron's formula

**Definition.** **Heron's formula** gives the area of a triangle from its three sides a, b, c without needing the height.

**Rules**

- s = (a + b + c)/2 (semi-perimeter)
- **Area = √[s(s − a)(s − b)(s − c)]**
- Units: square units (cm², m²).
- Equilateral triangle: area = (√3/4)a². Valid for any triangle where each side < s.

**Worked example**

Sides 13, 14, 15 cm. s = 21. Area = √[21 × 8 × 7 × 6] = √7056 = **84 cm²**.

**Common errors**

- Using the perimeter instead of the semi-perimeter.
- Forgetting the square root or the units (cm²).

> **🧠 Mnemonic — Heron's formula**
> **"S, then S-minus each side, all under a root"**
> s(s − a)(s − b)(s − c) under √
> *Why it sticks:* the chant 'ess, ess-a, ess-b, ess-c' has a rhythm.

---

## Unit 11 — Surface Areas and Volumes (10 marks)

### 11.1 Total and curved surface area of a right circular cone, sphere and hemisphere

**Definition.** **Curved (lateral) surface area** is the area of the curved part only; **total surface area** includes any flat base.

**Rules** (r = radius, h = height, l = slant height, l² = r² + h²)

| Solid | CSA | TSA |
|---|---|---|
| Cone | πrl | πr(l + r) |
| Sphere | 4πr² | 4πr² |
| Hemisphere | 2πr² | 3πr² |

Use π = 22/7 unless told otherwise.

**Worked example**

Cone r = 7 cm, h = 24 cm. l = √(49 + 576) = 25 cm. CSA = (22/7) × 7 × 25 = **550 cm²**; TSA = 550 + (22/7) × 49 = 550 + 154 = **704 cm²**.

**Common errors**

- Using h in place of l in CSA of a cone.
- Writing TSA of hemisphere as 2πr² (that is the CSA).

> **🧠 Mnemonic — hemisphere and sphere areas**
> **"Sphere 4, Hemi 2 curved, 3 total"**
> Sphere 4πr²; hemisphere CSA 2πr²; hemisphere TSA 3πr²
> *Why it sticks:* halve the 4 to get 2; add the lid (1) to get 3.

### 11.2 Volume of a right circular cone, sphere and hemisphere

**Rules**

| Solid | Volume |
|---|---|
| Cone | ⅓πr²h |
| Sphere | (4/3)πr³ |
| Hemisphere | (2/3)πr³ |

Volume is in cubic units. Cone = ⅓ of a cylinder of the same r and h.

**Worked example**

Sphere r = 3 cm. V = (4/3) × 3.14 × 27 = **113.04 cm³** (π = 3.14).

**Common errors**

- Forgetting ⅓ for the cone.
- Using r² instead of r³ for spheres.

> **🧠 Mnemonic — volume fractions**
> **"Cone one-third, Sphere four-thirds, Hemi two-thirds"**
> ⅓πr²h; 4/3 πr³; 2/3 πr³
> *Why it sticks:* hemisphere is exactly half of the sphere's 4/3.

---

## Unit 12 — Statistics (5 marks)

### 12.1 Bar graph

**Definition.** A **bar graph** shows data of categories as bars of equal width; the **height** (or length) shows the frequency.

**Key facts**

1. Gaps between bars are equal.
2. Scale on the vertical axis must be uniform.

**Worked example**

Marks of 4 students: A 40, B 55, C 30, D 70 → draw four bars of heights 40, 55, 30, 70.

**Common errors**

- Unequal widths or no axis labels.

### 12.2 Histogram

**Definition.** A **histogram** is a graph of a **continuous** frequency distribution; adjacent rectangles with **no gaps** have class intervals on the x-axis and frequencies on the y-axis.

**Key facts**

1. When class intervals are unequal, use **adjusted frequency** = (minimum class size ÷ class size) × frequency.
2. Area of each rectangle is proportional to the frequency.

**Worked example**

Class 0–10 (f = 5), 10–20 (f = 8) → two touching rectangles of heights 5 and 8.

**Common errors**

- Leaving gaps (that makes it a bar graph).
- Not adjusting for unequal class widths.

### 12.3 Frequency polygon

**Definition.** A **frequency polygon** is formed by joining the mid-points of the tops of histogram rectangles (class marks) by line segments.

**Key facts**

1. Class mark = (upper limit + lower limit)/2.
2. Add imaginary classes of zero frequency at both ends so the polygon closes on the x-axis.
3. It can also be drawn without a histogram, by plotting class marks against frequencies.

**Worked example**

Class 10–20 has class mark 15; plot (15, frequency).

**Common errors**

- Joining the corners of the rectangles instead of mid-points.
- Not closing the polygon.

> **🧠 Mnemonic — statistical graphs**
> **"Bars have Breaks, Histograms Hug, Polygons join Peaks' midpoints"**
> Bar graph — gaps between bars
> Histogram — no gaps (continuous)
> Frequency polygon — join mid-points
> *Why it sticks:* B-B, H-H, P-P alliteration.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | number-set nesting | "NeW ZeBras Quietly Run" | N — Natural; W — Whole; Z — Integers; Q — Rational; R — Real |
| 2 | decimal types | "Rational Repeats or Rests; Irrational Runs Randomly" | Rational — terminates (rests) or recurs (repeats); Irrational — never ends, never repeats |
| 3 | rationalising | "Flip the sign, kill the root" | Flip the sign between the terms (conjugate); the product becomes a² − b, root gone. |
| 4 | which law | "Multiply — Add; Power — Multiply; Divide — Subtract" | Same base × : add exponents; Power of a power: multiply exponents; Same base ÷ : subtract exponents |
| 5 | degree names | "1 Line, 2 Quad, 3 Cube" | Degree 1 — linear; Degree 2 — quadratic (square, 4 sides); Degree 3 — cubic |
| 6 | Factor Theorem test | "Zero value, factor true" | If p(a) = 0 then (x − a) is a factor; if the remainder is non-zero it is not. |
| 7 | square of a binomial | "First squared, twice the product, last squared" | (a ± b)² = a² ± 2ab + b² |
| 8 | abscissa vs ordinate | "A before O, X before Y" | Abscissa — x (first); Ordinate — y (second) |
| 9 | signs in quadrants | "Plus-Plus, Minus-Plus, Minus-Minus, Plus-Minus" | I (+,+); II (−,+); III (−,−); IV (+,−) |
| 10 | graph steps | "Table, Plot, Join, Check" | T — make a table of (x, y); P — plot the points; J — join with a straight line; C — verify with a third point |
| 11 | five postulates in order | "Join, Produce, Circle, Right, Parallel" | 1 — Join any two points by a line; 2 — Produce a line indefinitely; 3 — Circle with any centre and radius; 4 — All Right angles equal; 5 — Parallel postulate (meeting of lines) |
| 12 | complementary vs supplementary | "C for Corner (90°), S for Straight (180°)" |  |
| 13 | transversal angle pairs | "F is Equal, Z is Equal, C adds to 180" | F-shape — corresponding angles equal; Z-shape — alternate interior angles equal; C-shape — co-interior angles sum to 180° |
| 14 | valid congruence criteria | "SAS, ASA, AAS, SSS, RHS — and no 'Donkey' (ASS) or AAA" | Valid: SAS, ASA, AAS, SSS, RHS; Invalid: SSA, AAA |
| 15 | parallelogram properties | "Opposites Equal, Diagonals Bisect" | Opposite sides equal; opposite angles equal; diagonals bisect each other |
| 16 | centre vs circumference angle | "Centre is Double, Circumference is Half" | Angle at centre = 2 × angle at circumference |
| 17 | cyclic quadrilateral | "Opposite Angles: 180, Cycle Complete" | Opposite angles supplementary |
| 18 | Heron's formula | "S, then S-minus each side, all under a root" | s(s − a)(s − b)(s − c) under √ |
| 19 | hemisphere and sphere areas | "Sphere 4, Hemi 2 curved, 3 total" | Sphere 4πr²; hemisphere CSA 2πr²; hemisphere TSA 3πr² |
| 20 | volume fractions | "Cone one-third, Sphere four-thirds, Hemi two-thirds" | ⅓πr²h; 4/3 πr³; 2/3 πr³ |
| 21 | statistical graphs | "Bars have Breaks, Histograms Hug, Polygons join Peaks' midpoints" | Bar graph — gaps between bars; Histogram — no gaps (continuous); Frequency polygon — join mid-points |

---

## Sources

- `../ML_Class-09.md` §3.1 (unit list and weightage from the 2025 DERT revision, MBOSE Notification No. 273; the 2026 unit list could not be read).
- Mathematics Class 9, NCERT (Meghalaya Edition).
- Euclid's *Elements* for Unit 5.
