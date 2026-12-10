---
notes_for: school|NL|Class-09
board: NBSE
level: Class 9 (Secondary)
subject: Mathematics
textbook: NCERT Mathematics Class IX (as adopted by NBSE)
session: 2026-27
mnemonic_count: 12
last_written: 2026-10-06
---

# NBSE Class 9 — Mathematics: Complete Study Notes
*Based on the syllabus in `../NL_Class-09.md` §3.5 · Textbook: NCERT Class IX Mathematics (NBSE-aligned)*

## How to use these notes
Each `##` is a unit as the syllabus table names it; each `###` is a syllabus chapter. Learn Definition and Rules, redo the Worked example closed-book, read Common errors twice. Every mnemonic is marked 🧠 and collected in the Master List at the end. Phase I = Ch 1, 2, 4, 3, 10; Phase II = Ch 5–9, 11, 12.

> ⚠️ Unverified — the Triangles / Quadrilaterals split. NBSE's table gives chapters 7 and 8 a combined 12 marks; both chapters are covered below.

---

## Unit I — Number Systems

### 1. Number Systems

**Definition.** A **rational number** is one expressible as `p/q` (p, q integers, q ≠ 0). An **irrational number** cannot be so expressed; its decimal expansion is non-terminating and non-recurring. **Real numbers** = rationals ∪ irrationals.

**Key facts**
1. N ⊂ W ⊂ Z ⊂ Q ⊂ R.
2. Rational decimals either terminate or repeat; irrational ones do neither (√2, √3, π).
3. Between any two reals there are infinitely many rationals and irrationals.
4. Sum/product of a non-zero rational and an irrational is irrational; sum of two irrationals may be rational (√2 + (−√2) = 0).
5. Every real number has a unique point on the number line (found by successive magnification).

**Rules**
- Laws of exponents (a > 0): `a^m · a^n = a^(m+n)`, `(a^m)^n = a^(mn)`, `a^m / a^n = a^(m−n)`, `a^m · b^m = (ab)^m`, `a^(1/n) = nth root of a`.
- Identities: `(a+b)(a−b) = a² − b²`; `(a+√b)(a−√b) = a² − b`.
- Rationalising: `1/(a+√b) = (a−√b)/(a²−b)`.

**Worked example.** Rationalise `1/(√5 + √2)`. Multiply top and bottom by `√5 − √2`: denominator `5 − 2 = 3`. Answer `(√5 − √2)/3`.

**Common errors**
- Calling 22/7 irrational: it is rational (π is irrational).
- Thinking `0.333…` is non-terminating hence irrational; recurring means rational.
- Writing `√(a+b) = √a + √b`.

> **🧠 Mnemonic — number-set nesting**
> **"Naughty Wolves Zip Quickly Round"**
> N — Natural
> W — Whole
> Z — Integers
> Q — Rational
> R — Real
> *Why it sticks:* each set sits inside the next, like boxes in order.

---

## Unit II — Algebra

### 2. Polynomials

**Definition.** A **polynomial** in x is an expression `a₀ + a₁x + … + aₙxⁿ` with whole-number powers. The highest power is its **degree**. A **zero** of p(x) is a number c with p(c) = 0.

**Key facts**
1. Degree 1 = linear, 2 = quadratic, 3 = cubic; a constant has degree 0; the zero polynomial has no defined degree.
2. A polynomial of degree n has at most n zeros.
3. By number of terms: monomial, binomial, trinomial.

**Rules**
- **Remainder Theorem:** dividing p(x) by (x − a) leaves remainder p(a).
- **Factor Theorem:** (x − a) is a factor of p(x) iff p(a) = 0.
- `(x+y)² = x²+2xy+y²`; `(x−y)² = x²−2xy+y²`; `x²−y² = (x+y)(x−y)`.
- `(x+y+z)² = x²+y²+z²+2xy+2yz+2zx`.
- `(x+y)³ = x³+y³+3xy(x+y)`; `(x−y)³ = x³−y³−3xy(x−y)`.
- `x³+y³ = (x+y)(x²−xy+y²)`; `x³−y³ = (x−y)(x²+xy+y²)`.
- `x³+y³+z³−3xyz = (x+y+z)(x²+y²+z²−xy−yz−zx)`; if x+y+z = 0 then x³+y³+z³ = 3xyz.

**Worked example.** Factorise `x³ − 2x² − x + 2`. Try x = 1: 1 − 2 − 1 + 2 = 0, so (x−1) is a factor. Divide: `x² − x − 2 = (x−2)(x+1)`. Result `(x−1)(x−2)(x+1)`.

**Common errors**
- `x + 1/x` is not a polynomial (negative power); `√x` also not.
- In the cubes sum, writing `x²+xy+y²` (sign wrong): the sum has `−xy`.
- Using p(−a) for the factor (x − a).

> **🧠 Mnemonic — sign pattern of cube factorisation**
> **"SOAP"**
> S — Same sign as the cube's sign in the first bracket
> O — Opposite sign for the middle term of the second bracket
> AP — Always Positive last term
> *Why it sticks:* `x³+y³ = (x+y)(x²−xy+y²)`: Same, Opposite, Always Positive.

### 3. Linear Equations in Two Variables

**Definition.** An equation `ax + by + c = 0` with a, b not both zero is a **linear equation in two variables**; a solution is a pair (x, y) satisfying it.

**Key facts**
1. It has infinitely many solutions; each is a point on a straight line.
2. Graph is a straight line; any point on it is a solution.
3. `x = k` is a line parallel to the y-axis; `y = k` is parallel to the x-axis.
4. `y = mx` passes through the origin.

**Rules**
- To graph: choose ≥ 2 (better 3) values of x, compute y, plot, join.
- Check a point by substitution.

**Worked example.** Draw `2x + y = 6`. x = 0 → y = 6; x = 3 → y = 0; x = 1 → y = 4. Plot (0,6), (3,0), (1,4); the three are collinear; join.

**Common errors**
- Plotting only one point.
- Drawing `x = 3` as horizontal.
- Mixing x and y order in a pair.

> **🧠 Mnemonic — axis-parallel lines**
> **"x equals, upright; y equals, lying down"**
> x = k — vertical line (parallel to y-axis)
> y = k — horizontal line (parallel to x-axis)
> *Why it sticks:* the constant names the axis you cross; the line stands or lies across it.

---

## Unit III — Coordinate Geometry

### 4. Coordinate Geometry

**Definition.** The **Cartesian plane** is formed by the x-axis and y-axis meeting at the **origin** O(0,0); a point is located by an ordered pair **(x, y)** — abscissa and ordinate.

**Key facts**
1. Axes divide the plane into four quadrants.
2. Point on the x-axis: (x, 0); on the y-axis: (0, y).
3. Signs: I (+,+), II (−,+), III (−,−), IV (+,−).
4. (a, b) ≠ (b, a) unless a = b.

**Rules**
- Abscissa = perpendicular distance from y-axis; ordinate = from x-axis.
- Plot: move x horizontally, then y vertically.

**Worked example.** Locate (−3, 4): 3 left of the y-axis, 4 up: Quadrant II.

**Common errors**
- Reversing x and y.
- Putting (0, 5) on the x-axis (it is on the y-axis).
- Counting quadrants clockwise.

> **🧠 Mnemonic — quadrant signs**
> **"Plus-Plus, Minus-Plus, Minus-Minus, Plus-Minus"** — read anticlockwise from I
> I — (+,+)
> II — (−,+)
> III — (−,−)
> IV — (+,−)
> *Why it sticks:* anticlockwise from top right, the signs flip x first, then y, then x again.

---

## Unit IV — Geometry

### 5. Introduction to Euclid's Geometry

**Definition.** An **axiom** is a self-evident universal truth; a **postulate** is a geometry-specific assumption; a **theorem** is a statement proved from these.

**Key facts**
1. Euclid's common notions include: things equal to the same thing are equal to one another; equals added to equals give equals; the whole is greater than the part.
2. Euclid's five postulates: (1) a straight line may be drawn between any two points; (2) a terminated line can be produced indefinitely; (3) a circle can be drawn with any centre and radius; (4) all right angles are equal; (5) if a line meets two lines so that interior angles on one side sum to less than two right angles, the two lines meet on that side when produced.
3. Playfair's axiom (equivalent to postulate 5): through a point not on a line there is exactly one line parallel to it.
4. Two distinct lines cannot have more than one point in common.

**Rules.** Proofs proceed from definitions, axioms and postulates by logical steps.

**Worked example.** If AB = PQ and PQ = XY, then AB = XY (first common notion).

**Common errors**
- Confusing axiom and postulate.
- Claiming a theorem is assumed, not proved.

> **🧠 Mnemonic — Euclid's postulates by theme**
> **"Line, Extend, Circle, Right, Parallel"**
> L — draw a line between two points
> E — extend it
> C — draw a circle
> R — all right angles equal
> P — parallel postulate
> *Why it sticks:* five words in the order of the five postulates.

### 6. Lines and Angles

**Definition.** Two angles are **complementary** if they sum to 90°, **supplementary** if to 180°. Angles on a straight line form a **linear pair**.

**Key facts**
1. Vertically opposite angles are equal.
2. Linear pair axiom: angles of a linear pair sum to 180°.
3. Transversal across parallel lines: corresponding angles equal, alternate interior equal, co-interior (same-side interior) supplementary.
4. Converses hold: equal corresponding/alternate angles imply parallel lines.
5. Lines parallel to the same line are parallel to each other.
6. Triangle angle sum = 180°; exterior angle = sum of the two interior opposite angles.

**Rules.** Use the above to set up equations for unknown angles.

**Worked example.** Two parallel lines are cut by a transversal; one co-interior angle is 65°. The other = 180° − 65° = 115°.

**Common errors**
- Treating co-interior angles as equal.
- Applying the parallel-line theorems when the lines are not given as parallel.

> **🧠 Mnemonic — which angle pairs are equal**
> **"Corresponding is F, Alternate is Z, Co-interior is C"**
> F — corresponding, equal
> Z — alternate, equal
> C — co-interior, sum 180°
> *Why it sticks:* the letter shape traced between parallel lines tells the pair.

### 7. Triangles

**Definition.** Two triangles are **congruent** if sides and angles of one equal those of the other (same shape and size).

**Key facts**
1. Congruence criteria: SAS, ASA, AAS, SSS, and RHS (right-angled triangles).
2. CPCT: corresponding parts of congruent triangles are equal.
3. Angles opposite equal sides are equal (isosceles); converse also true.
4. Each angle of an equilateral triangle is 60°.
5. In a triangle, the larger side is opposite the larger angle, and conversely.
6. Triangle inequality: sum of any two sides > third side.

**Rules.** To prove a relationship: identify two triangles, state three matching pairs with reasons, name the criterion, then use CPCT.

**Worked example.** In isosceles △ABC (AB = AC), D is midpoint of BC. △ABD ≅ △ACD by SSS (AB = AC, BD = DC, AD common), so ∠B = ∠C by CPCT.

**Common errors**
- Using "SSA" or "AAA" as criteria (not valid).
- Writing congruence letters in the wrong correspondence order.
- Quoting CPCT before proving congruence.

> **🧠 Mnemonic — congruence rules**
> **"SAS, ASA, AAS, SSS, RHS — SASSY ARs"**
> SAS — side-angle-side
> ASA — angle-side-angle
> AAS — angle-angle-side
> SSS — three sides
> RHS — right angle, hypotenuse, side
> *Why it sticks:* the five valid rules; the banned ones are AAA and SSA.

### 8. Quadrilaterals

**Definition.** A **quadrilateral** is a closed four-sided figure. A **parallelogram** has both pairs of opposite sides parallel.

**Key facts**
1. Angle sum of a quadrilateral = 360°.
2. Parallelogram: opposite sides equal, opposite angles equal, diagonals bisect each other; a diagonal divides it into two congruent triangles.
3. Converses: a quadrilateral with opposite sides equal, or opposite angles equal, or diagonals bisecting each other, or one pair of opposite sides equal and parallel, is a parallelogram.
4. Rectangle: parallelogram with a right angle; diagonals equal. Rhombus: all sides equal; diagonals bisect at right angles. Square: both.
5. Mid-point theorem: the segment joining midpoints of two sides of a triangle is parallel to the third side and half of it; converse also holds.

**Rules.** Prove a parallelogram by any one converse above.

**Worked example.** In parallelogram ABCD, ∠A = 70°. Adjacent angles are supplementary: ∠B = 110°; ∠C = 70°; ∠D = 110°.

**Common errors**
- Assuming diagonals of a parallelogram are equal (only for rectangles).
- Claiming a quadrilateral is a parallelogram because diagonals are equal.
- Mid-point theorem: forgetting the "half".

> **🧠 Mnemonic — special parallelograms and diagonals**
> **"Rectangle Equal, Rhombus Right"**
> Rectangle — diagonals Equal
> Rhombus — diagonals meet at Right angles
> Square — both
> *Why it sticks:* the first letters pair property to shape.

### 9. Circles

**Definition.** A **circle** is the locus of points at a fixed distance (radius) from a fixed point (centre). A **chord** joins two points on it; the longest chord is the **diameter**.

**Key facts**
1. Equal chords subtend equal angles at the centre, and conversely.
2. The perpendicular from the centre to a chord bisects it; the line from the centre to the midpoint of a chord is perpendicular to it.
3. Equal chords are equidistant from the centre, and conversely.
4. Angle subtended by an arc at the centre is double that at any point of the remaining circle.
5. Angles in the same segment are equal; angle in a semicircle = 90°.
6. **Cyclic quadrilateral:** opposite angles sum to 180°; conversely, a quadrilateral with opposite angles supplementary is cyclic.
7. Exterior angle of a cyclic quadrilateral equals the interior opposite angle.

**Rules.** For chords: distance d, radius r, half-chord h: `r² = d² + h²`.

**Worked example.** Chord 16 cm in a circle of radius 10 cm: h = 8, d = √(100 − 64) = 6 cm.

**Common errors**
- Applying "angle at centre = 2 × angle at circumference" for the same arc but using the wrong arc.
- Taking the quadrilateral inscribed in a circle as having equal opposite angles (they are supplementary).

> **🧠 Mnemonic — circle angle theorems**
> **"Centre Doubles, Semicircle Right, Cyclic 180"**
> Centre Doubles — angle at centre = 2 × angle at circumference
> Semicircle Right — 90°
> Cyclic 180 — opposite angles sum to 180°
> *Why it sticks:* three phrases = three headline theorems.

---

## Unit V — Mensuration

### 10. Heron's Formula

**Definition.** For a triangle with sides a, b, c, the **semi-perimeter** is `s = (a+b+c)/2` and **Heron's formula** gives Area = `√[s(s−a)(s−b)(s−c)]`.

**Key facts**
1. Useful when height is not given.
2. Equilateral triangle: Area = `(√3/4)a²`.
3. Isosceles (equal sides a, base b): Area = `(b/4)·√(4a² − b²)`.
4. Quadrilateral area: split by a diagonal into two triangles.

**Rules.** Units: cm → cm². Compute s first; check each of (s − a), (s − b), (s − c) is positive.

**Worked example.** Sides 13, 14, 15: s = 21; area = √(21·8·7·6) = √7056 = 84 cm².

**Common errors**
- Using perimeter instead of semi-perimeter.
- Forgetting the square root.
- Not splitting a quadrilateral properly.

> **🧠 Mnemonic — Heron's formula**
> **"S, S-a, S-b, S-c, root the lot"**
> S — semi-perimeter
> S-a, S-b, S-c — differences
> root — square root of the product
> *Why it sticks:* a chant that lists the four factors in order.

### 11. Surface Areas and Volumes

**Definition.** **Surface area** is total area of the faces/surface (CSA = curved only; TSA = total). **Volume** is the space occupied.

**Key facts**
1. Cuboid: TSA = 2(lb + bh + hl); LSA = 2h(l + b); V = lbh; diagonal = √(l²+b²+h²).
2. Cube: TSA = 6a²; LSA = 4a²; V = a³.
3. Cylinder: CSA = 2πrh; TSA = 2πr(r+h); V = πr²h.
4. Cone: slant `l = √(r²+h²)`; CSA = πrl; TSA = πr(r+l); V = ⅓πr²h.
5. Sphere: SA = 4πr²; V = (4/3)πr³.
6. Hemisphere: CSA = 2πr²; TSA = 3πr²; V = (2/3)πr³.

**Rules.** Use π = 22/7 unless told otherwise; keep units consistent (cm², cm³).

**Worked example.** Cone r = 7 cm, h = 24 cm: l = 25; CSA = (22/7)(7)(25) = 550 cm²; V = ⅓(22/7)(49)(24) = 1232 cm³.

**Common errors**
- Using h instead of l in CSA of a cone.
- Forgetting the base when the question asks for TSA of a closed solid.
- Mixing cm and m.

> **🧠 Mnemonic — cone vs cylinder volumes**
> **"Cone is a Third of the Cylinder"**
> Cylinder — πr²h
> Cone — one-third of it
> Sphere — (4/3)πr³
> *Why it sticks:* cone fills a cylinder in three pours.

---

## Unit VI — Statistics

### 12. Statistics

**Definition.** **Statistics** is the collection, presentation, analysis and interpretation of data. Mean, median and mode are **measures of central tendency**.

**Key facts**
1. Raw data → frequency distribution table (ungrouped or grouped, with class intervals).
2. Graphs: bar graph, histogram (class intervals, no gaps), frequency polygon.
3. Class width = upper limit − lower limit; class mark = (lower + upper)/2.
4. Mean = Σx/n; for frequency data Σfx/Σf.
5. Median: middle value of ordered data; mode: most frequent value.

**Rules**
- Median, n odd: value at position (n+1)/2. n even: average of the n/2 and (n/2 + 1)th values.
- Histogram with unequal widths needs adjusted frequency heights.

**Worked example.** Data 3, 5, 7, 5, 9, 5, 11: mean = 45/7 ≈ 6.43; ordered 3,5,5,5,7,9,11 median = 5; mode = 5.

**Common errors**
- Finding the median without ordering.
- Leaving gaps between histogram bars.
- Using frequency instead of class mark in the mean.

> **🧠 Mnemonic — which average is which**
> **"Mean Adds, Median Middles, Mode Most"**
> Mean — add and divide
> Median — middle after sorting
> Mode — most frequent
> *Why it sticks:* three M-words, each tied to a plain verb.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Number-set nesting | Naughty Wolves Zip Quickly Round | N, W, Z, Q, R |
| 2 | Cube factor signs | SOAP | Same, Opposite, Always Positive |
| 3 | Axis-parallel lines | x equals upright; y equals lying down | x = k vertical, y = k horizontal |
| 4 | Quadrant signs | Anticlockwise flip | (+,+),(−,+),(−,−),(+,−) |
| 5 | Euclid's postulates | Line, Extend, Circle, Right, Parallel | the five postulates |
| 6 | Parallel-line angle pairs | F, Z, C | corresponding, alternate, co-interior |
| 7 | Congruence rules | SAS, ASA, AAS, SSS, RHS | five valid rules |
| 8 | Special parallelogram diagonals | Rectangle Equal, Rhombus Right | equal / perpendicular |
| 9 | Circle theorems | Centre Doubles, Semicircle Right, Cyclic 180 | three key theorems |
| 10 | Heron's formula | S, S-a, S-b, S-c, root | √[s(s−a)(s−b)(s−c)] |
| 11 | Cone vs cylinder volume | Cone is a Third | ⅓πr²h |
| 12 | Averages | Add, Middle, Most | mean, median, mode |

---

## Sources
NCERT Mathematics Class IX; NBSE *Phase-I & II Class IX Promotion Examination 2026 — Division of Topics/Chapters*; parent syllabus `../NL_Class-09.md`.
