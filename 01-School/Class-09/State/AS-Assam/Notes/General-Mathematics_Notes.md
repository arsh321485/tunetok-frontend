---
notes_for: school|AS|Class-09
board: SEBA / ASSEB Division-I (Assam)
level: Class 9 (Secondary)
subject: General Mathematics (C2)
textbook: SEBA edition of NCERT Mathematics — Textbook for Class IX
session: 2025-26
units_covered: 11
mnemonic_count: 9
last_written: 2026-10-06
---

# Assam (SEBA) Class 9 — General Mathematics: Complete Study Notes
*Based on the syllabus in `../AS_Class-09.md` (section 3.1) · Textbook: SEBA edition of NCERT Mathematics, Class IX*

## How to use these notes
Each unit row of the syllabus is a `##` section and each listed sub-topic has its own `###`. Mnemonics appear in blockquotes and are collected at the end.

> ⚠️ Unverified — The parent syllabus notes that SEBA may retain chapters (Constructions, Areas of Parallelograms) that NCERT dropped; the exact 2025-26 chapter set and half-yearly/annual split was not confirmed. Notes follow the classic NCERT Class IX content.

---

## Unit 1 — Number Systems

### 1.1 Irrational numbers
**Definition.** A **rational number** can be written p/q with integers p, q and q ≠ 0. An **irrational number** cannot; it has a non-terminating, non-repeating decimal.
**Key facts**
1. √2, √3, √5, π are irrational; √4 = 2 is rational.
2. Rational + irrational, and rational (non-zero) × irrational, are irrational.
3. Sum/product of two irrationals may be rational: √2 × √2 = 2.
**Worked example.** Insert an irrational number between 2 and 3: √5 ≈ 2.236 lies between them (since 4 < 5 < 9).
**Common errors**
- Treating 22/7 as π (it is only an approximation; π is irrational).
- Calling √(perfect square) irrational.

### 1.2 Real numbers and their decimal expansions
**Definition.** **Real numbers** = rationals ∪ irrationals; every real corresponds to a point on the number line.
**Key facts**
1. Rational → decimal terminates or repeats (e.g. 1/3 = 0.3̄).
2. Irrational → non-terminating, non-repeating.
3. Repeating decimal to p/q: let x = 0.3̄ → 10x − x = 3 → x = 1/3.
**Worked example.** Express 0.6̄ as p/q: x = 0.666…; 10x = 6.666…; 9x = 6; x = 2/3.
**Common errors**
- For two repeating digits (0.ab̄) forgetting to multiply by 100, not 10.

> **🧠 Mnemonic — number system chain**
> **NWIRQ**
> N — Natural, W — Whole, I — Integers, Q — Rational, R — Real
> *Why it sticks:* each set nests inside the next, "N W I Q R" read left-to-right widens the set.

### 1.3 Representing real numbers on the number line
**Definition.** **Successive magnification** locates a decimal by zooming into intervals; √n is located using the spiral (Pythagoras) construction.
**Key facts**
1. To plot √2: draw a unit right triangle (legs 1, 1), hypotenuse = √2; with compass mark it on the line from O.
2. To plot √3: build a right triangle on √2 with a unit leg, hypotenuse = √3; continue for √4, √5…
**Worked example.** To locate 2.65, magnify 2–3 into ten parts, then 2.6–2.7, then 2.65 is the midpoint.
**Common errors**
- Marking the arc from the wrong end of the segment.

### 1.4 Laws of exponents for real numbers
**Rules** (a > 0; p, q rational)
- a^p × a^q = a^(p+q)
- (a^p)^q = a^(pq)
- a^p / a^q = a^(p−q)
- a^p × b^p = (ab)^p
- a^(1/n) = ⁿ√a; a^(−n) = 1/a^n
**Worked example.** (16)^(3/4) = (2⁴)^(3/4) = 2³ = 8.
**Common errors**
- Writing a^p × a^q = a^(pq).
- Adding exponents when bases differ.

> **🧠 Mnemonic — exponent laws**
> **"Multiply–Add, Power–Multiply, Divide–Subtract"**
> Same base multiplied → ADD powers; power of a power → MULTIPLY powers; divide → SUBTRACT powers.
> *Why it sticks:* the operation changes down one level (× → +, power → ×, ÷ → −).

### 1.5 Rationalisation
**Definition.** **Rationalising** removes a surd from the denominator by multiplying by its conjugate.
**Rules.** 1/(√a + √b) = (√a − √b)/(a − b), using (x+y)(x−y) = x² − y².
**Worked example.** 1/(√5 + √2) = (√5 − √2)/(5 − 2) = (√5 − √2)/3.
**Common errors**
- Multiplying only the denominator, not the numerator.
- Using √a + √b again instead of the conjugate.

---

## Unit 2 — Polynomials

### 2.1 Zeroes
**Definition.** A **polynomial** in x is a sum of terms of the form aₙxⁿ with whole-number n. The **degree** is the highest power. A **zero** of p(x) is a number c with p(c) = 0.
**Key facts**
1. A linear polynomial ax + b has one zero, −b/a.
2. A polynomial of degree n has at most n zeroes.
3. Constant polynomial (non-zero) has no zero.
**Worked example.** Zero of p(x) = 3x − 6: 3x − 6 = 0 → x = 2.
**Common errors**
- Treating 1/x or √x as polynomials (exponent must be a whole number).

### 2.2 Remainder Theorem
**Definition.** If p(x) is divided by (x − a), the remainder is p(a).
**Rules.** **Factor Theorem:** (x − a) is a factor of p(x) iff p(a) = 0.
**Worked example.** Remainder of x³ + 3x² + 3x + 1 divided by x + 2: p(−2) = −8 + 12 − 6 + 1 = −1.
**Common errors**
- Evaluating p(2) for divisor (x + 2); the value to use is p(−2).

### 2.3 Factorisation
**Key facts**
1. Splitting the middle term: x² + bx + c → find two numbers with product c and sum b.
2. For cubics, find a root by trial using factors of the constant term (Factor Theorem), then divide.
**Worked example.** x² + 7x + 12 = (x + 3)(x + 4) since 3×4 = 12, 3+4 = 7.
**Common errors**
- Wrong sign for the numbers when c is positive but b negative (both negative).

### 2.4 Algebraic identities
**Rules**
1. (a+b)² = a² + 2ab + b²
2. (a−b)² = a² − 2ab + b²
3. a² − b² = (a+b)(a−b)
4. (x+a)(x+b) = x² + (a+b)x + ab
5. (a+b)³ = a³ + b³ + 3ab(a+b)
6. (a−b)³ = a³ − b³ − 3ab(a−b)
7. a³ + b³ = (a+b)(a² − ab + b²); a³ − b³ = (a−b)(a² + ab + b²)
8. (a+b+c)² = a²+b²+c²+2ab+2bc+2ca
9. If a+b+c = 0 then a³+b³+c³ = 3abc.
**Worked example.** 99² = (100 − 1)² = 10000 − 200 + 1 = 9801.
**Common errors**
- (a+b)² = a² + b² (missing 2ab).
- Sign error in a³ + b³ second factor.

> **🧠 Mnemonic — cube sum/difference signs**
> **SOAP**
> S — Same sign as the original in the first bracket
> O — Opposite sign in the middle term of the second bracket
> A — Always positive last term
> *Why it sticks:* a³ − b³ = (a − b)(a² + ab + b²): Same, Opposite, Always Positive.

---

## Unit 3 — Coordinate Geometry

### 3.1 Cartesian system
**Definition.** Two perpendicular number lines, the **x-axis** (horizontal) and **y-axis** (vertical), meet at the **origin** O(0,0) and split the plane into four quadrants.
**Key facts**
1. Point P(x, y): x = abscissa, y = ordinate.
2. Quadrants (anticlockwise from top-right): I (+,+), II (−,+), III (−,−), IV (+,−).
3. Points on x-axis: (x, 0); on y-axis: (0, y).
**Worked example.** (−3, 4) is in Quadrant II.
**Common errors**
- Writing (y, x) instead of (x, y).
- (3, 0) is on the x-axis, not in a quadrant.

> **🧠 Mnemonic — quadrant signs**
> **"All Students Take Chocolate"** (quadrant I → IV order, from trigonometry)
> A — All positive (I), S — Sine (II), T — Tangent (III), C — Cosine (IV)
> *Why it sticks:* for Class 9 use it only to recall which quadrant is I–IV; signs are (+,+), (−,+), (−,−), (+,−).

### 3.2 Plotting points
**Key facts**
1. Move x units along x-axis (right if +), then y units parallel to y-axis (up if +).
2. Reflection in x-axis: (x, y) → (x, −y); in y-axis: (−x, y).
**Worked example.** Plot (2, −3): 2 right, 3 down → Quadrant IV.
**Common errors**
- Scale mismatched on the two axes.

---

## Unit 4 — Linear Equations in Two Variables

### 4.1 Solutions
**Definition.** A **linear equation in two variables** has the form ax + by + c = 0 (a, b not both zero). A **solution** is a pair (x, y) satisfying it.
**Key facts**
1. It has infinitely many solutions.
2. Equation of x-axis: y = 0; of y-axis: x = 0; y = k is parallel to x-axis; x = k parallel to y-axis.
**Worked example.** Is (1, 2) a solution of 2x + y = 4? 2 + 2 = 4, yes.
**Common errors**
- Thinking there is a unique solution without a second equation.

### 4.2 Graph of a linear equation
**Key facts**
1. The graph is a straight line; every point on it is a solution.
2. Find at least two (preferably three) points to plot; the third checks accuracy.
**Worked example.** x + y = 5: (0,5), (5,0), (2,3). Join to get the line.
**Common errors**
- Plotting only one point, or miscalculating y after substitution.

---

## Unit 5 — Introduction to Euclid's Geometry; Lines & Angles

### 5.1 Axioms and postulates
**Definition.** **Axioms** are universal truths assumed without proof; **postulates** are assumptions specific to geometry. A **theorem** is a statement proved from these.
**Key facts**
1. Euclid's axioms: things equal to the same thing are equal to one another; if equals are added to equals the wholes are equal; the whole is greater than the part; things which coincide are equal; etc.
2. Euclid's fifth postulate: if a line meets two lines so that the interior angles on one side sum to less than two right angles, the two lines meet on that side.
3. Playfair's axiom: through a point not on a line there is exactly one line parallel to it.
**Worked example.** If AB = CD and CD = PQ then AB = PQ (first axiom).
**Common errors**
- Confusing axioms with theorems.

### 5.2 Pairs of angles, parallel lines and transversal
**Key facts**
1. Linear pair: adjacent angles on a straight line sum to 180°.
2. Vertically opposite angles are equal.
3. Transversal on parallel lines: corresponding angles equal; alternate interior angles equal; co-interior angles sum 180°. The converses also hold.
4. Lines parallel to the same line are parallel to each other.
5. Angle sum of a triangle = 180°; exterior angle = sum of the two interior opposite angles.
**Worked example.** Co-interior angles are (2x + 10)° and (3x − 20)°: 5x − 10 = 180 → x = 38.
**Common errors**
- Applying equal-angle rules when the lines are not known to be parallel.

> **🧠 Mnemonic — angle rules with a transversal**
> **"F, Z, C"**
> F — corresponding angles equal; Z — alternate angles equal; C — co-interior supplementary (sum 180°)
> *Why it sticks:* trace the letter shape in the figure.

---

## Unit 6 — Triangles

### 6.1 Congruence criteria
**Definition.** Two triangles are **congruent** if all corresponding sides and angles are equal.
**Key facts.** Criteria: **SAS, ASA, AAS, SSS, RHS** (right angle–hypotenuse–side). AAA and SSA (non-right) are NOT criteria.
**Worked example.** In △ABC with AB = AC, the median AD: AB = AC, BD = DC, AD common → SSS → ∠B = ∠C.
**Common errors**
- Listing correspondence in wrong vertex order.

> **🧠 Mnemonic — congruence criteria**
> **"SAS, ASA, AAS, SSS, RHS — no AAA, no SSA"**
> *Why it sticks:* the two banned patterns are the ones to avoid: AAA gives similar (not congruent) triangles; SSA is ambiguous.

### 6.2 Properties
**Key facts**
1. Angles opposite equal sides are equal; sides opposite equal angles are equal (isosceles).
2. Equilateral triangle: all angles 60°.
**Worked example.** Isosceles with apex 40°: base angles = (180 − 40)/2 = 70°.
**Common errors**
- Assuming the apex angle equals the base angles.

### 6.3 Inequalities
**Key facts**
1. Larger side is opposite the larger angle, and vice versa.
2. Sum of any two sides > third side.
**Worked example.** Can 3, 4, 8 form a triangle? 3 + 4 = 7 < 8, no.
**Common errors**
- Checking only one pair of sides.

---

## Unit 7 — Quadrilaterals; Areas of Parallelograms & Triangles

### 7.1 Properties of parallelogram
**Key facts**
1. Opposite sides equal; opposite angles equal; diagonals bisect each other.
2. A quadrilateral with one pair of opposite sides equal and parallel is a parallelogram.
3. Rectangle: parallelogram with a right angle (diagonals equal). Rhombus: all sides equal (diagonals perpendicular). Square: both.
4. Angle sum of a quadrilateral = 360°.
**Worked example.** Parallelogram with ∠A = 70°: ∠B = 110°, ∠C = 70°, ∠D = 110°.
**Common errors**
- Saying diagonals of a parallelogram are equal (only for rectangle).

### 7.2 Mid-point theorem
**Rules.** The segment joining the mid-points of two sides of a triangle is parallel to the third side and half its length. Converse: a line through the mid-point of one side parallel to another bisects the third side.
**Worked example.** Triangle with BC = 12 cm: segment joining mid-points of AB and AC = 6 cm.
**Common errors**
- Joining mid-points of one side and a non-midpoint.

### 7.3 Figures on the same base and between the same parallels
**Rules**
1. Parallelograms on the same base and between the same parallels have equal area.
2. Area of parallelogram = base × height.
3. Triangle on the same base as a parallelogram, between the same parallels, has area ½ that of the parallelogram.
4. Triangles on the same base between the same parallels have equal area; a median divides a triangle into two equal-area triangles.
**Worked example.** Parallelogram base 10 cm, height 6 cm = 60 cm²; the triangle on it = 30 cm².
**Common errors**
- Using the slant side instead of the perpendicular height.

---

## Unit 8 — Circles

### 8.1 Chords
**Key facts**
1. Equal chords subtend equal angles at the centre (and conversely).
2. Perpendicular from the centre to a chord bisects it (and conversely).
3. Equal chords are equidistant from the centre.
4. Through three non-collinear points exactly one circle passes.
**Worked example.** Chord 16 cm, radius 10 cm: distance from centre = √(10² − 8²) = 6 cm.
**Common errors**
- Using the full chord instead of half in Pythagoras.

### 8.2 Arcs
**Key facts**
1. Angle subtended by an arc at the centre is double that at any point on the remaining circle.
2. Angles in the same segment are equal.
3. Angle in a semicircle = 90°.
**Worked example.** Arc subtends 80° at centre → 40° at circumference.
**Common errors**
- Applying the double-angle rule for a point on the same arc.

### 8.3 Cyclic quadrilaterals
**Rules.** Opposite angles of a cyclic quadrilateral sum to 180°; converse also true. Exterior angle = interior opposite angle.
**Worked example.** ∠A = 105° → ∠C = 75°.
**Common errors**
- Adding adjacent angles instead of opposite ones.

> **🧠 Mnemonic — circle theorems**
> **"Centre Double, Same-segment Same, Semicircle 90, Cyclic 180"**
> *Why it sticks:* four phrases, four theorems.

---

## Unit 9 — Constructions

### 9.1 Bisectors
**Key facts**
1. Angle bisector: arc from vertex cuts both arms; two equal arcs from those points intersect; join vertex.
2. Perpendicular bisector of a segment: arcs with radius more than half the segment from both ends.
3. Angles 60° (equilateral arcs), 90°, 30°, 45°, 120° from combinations.
**Worked example.** To make 45°: construct 90° and bisect it.
**Common errors**
- Changing compass width between the two arcs.

### 9.2 Triangle constructions
**Key facts**
1. Given base, base angle and sum of other two sides.
2. Given base, base angle and difference of other two sides.
3. Given perimeter and two base angles.
**Worked example.** Perimeter 11 cm, angles 60°, 45°: draw 11 cm line, bisect the two angles at ends, perpendicular bisectors of AX, AY meet the bisectors at B, C.
**Common errors**
- Sloppy arcs; remember to retain construction marks.

---

## Unit 10 — Heron's Formula; Surface Areas & Volumes

### 10.1 Area of triangle
**Rules.** **Heron's formula:** Area = √[s(s−a)(s−b)(s−c)] where s = (a+b+c)/2.
Equilateral: (√3/4)a²; right triangle: ½ × legs product.
**Worked example.** Sides 13, 14, 15: s = 21; area = √(21×8×7×6) = √7056 = 84 cm².
**Common errors**
- Using the perimeter instead of semi-perimeter s.

### 10.2 Cube, cuboid, cylinder, cone, sphere
**Rules** (l, b, h; r; slant height l = √(r²+h²))
| Solid | CSA | TSA | Volume |
|---|---|---|---|
| Cube | 4a² | 6a² | a³ |
| Cuboid | 2h(l+b) | 2(lb+bh+hl) | lbh |
| Cylinder | 2πrh | 2πr(r+h) | πr²h |
| Cone | πrl | πr(r+l) | ⅓πr²h |
| Sphere | — | 4πr² | ⁴⁄₃πr³ |
| Hemisphere | 2πr² | 3πr² | ⅔πr³ |
**Worked example.** Cone r = 7, h = 24: l = 25; CSA = 22/7 × 7 × 25 = 550 cm².
**Common errors**
- Using h instead of slant height l in the cone's CSA.
- Mixing units of length and volume.

> **🧠 Mnemonic — cone and cylinder volume**
> **"One-third for the Point"**
> A cone is one-third of the cylinder with the same base and height: ⅓πr²h.
> *Why it sticks:* three cones of ice-cream fill one cylinder tin.

---

## Unit 11 — Statistics & Probability

### 11.1 Presentation of data
**Key facts**
1. Raw data → frequency distribution table (tally marks).
2. **Bar graph:** equal gaps, equal width bars. **Histogram:** adjacent bars, class-intervals on x-axis, frequency on y. **Frequency polygon:** join mid-points of the tops of histogram bars (add zero-frequency classes at both ends).
3. Class mark = (upper + lower limit)/2.
**Worked example.** Class 10–20 → class mark 15.
**Common errors**
- Leaving gaps in a histogram; unequal class widths drawn with equal bars.

### 11.2 Mean, median, mode of ungrouped data
**Rules**
- Mean = Σx / n (or Σfx / Σf).
- Median: arrange in order; n odd → middle value; n even → average of the two middle values.
- Mode: most frequent value.
**Worked example.** Data 3, 5, 5, 7, 10: mean = 30/5 = 6; median = 5; mode = 5.
**Common errors**
- Taking the median without sorting.

> **🧠 Mnemonic — averages**
> **"MEAN = average, MEDIAN = middle, MODE = most"**
> *Why it sticks:* "Median" and "middle" both begin with M-E-D / M-I-D, like the median strip on a road.

### 11.3 Experimental probability
**Definition.** **Empirical probability** P(E) = (number of trials in which E occurred) / (total number of trials).
**Key facts.** 0 ≤ P(E) ≤ 1; sum of probabilities of all outcomes of an experiment = 1.
**Worked example.** A coin tossed 100 times gives 56 heads: P(head) = 56/100 = 0.56.
**Common errors**
- Expecting exactly 50% for 10 tosses; empirical probability varies.

---

## § Mnemonics Master List

| # | Encodes | Trigger | Expansion |
|---|---|---|---|
| 1 | Number system chain | NWIRQ | Natural, Whole, Integers, Rational, Real |
| 2 | Exponent laws | Multiply–Add, Power–Multiply, Divide–Subtract | × adds powers; power-of-power multiplies; ÷ subtracts |
| 3 | Cube sum/difference signs | SOAP | Same, Opposite, Always Positive |
| 4 | Quadrant order | All Students Take Chocolate | I All, II Sine, III Tangent, IV Cosine |
| 5 | Transversal angle rules | F, Z, C | Corresponding, Alternate, Co-interior |
| 6 | Congruence criteria | SAS ASA AAS SSS RHS | no AAA, no SSA |
| 7 | Circle theorems | Centre Double, Same-segment Same, Semicircle 90, Cyclic 180 | four standard theorems |
| 8 | Cone volume | One-third for the Point | ⅓πr²h |
| 9 | Averages | MEAN / MEDIAN / MODE | average / middle / most frequent |

---

## Sources
- NCERT Mathematics Textbook for Class IX (as adapted by SEBA).
- Parent syllabus: `../AS_Class-09.md` (section 3.1).
